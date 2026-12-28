import { type ReactNode, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { t as tl } from "../data/i18n-helpers";
import type { Block, Item, Unit, Variant } from "../data/workout";

type Draft = {
	values: Record<string, string[]>;
	choice: Record<string, string>;
	done: Record<string, boolean>;
};

type Last = { date: string; values: Record<string, string[]> };

const emptyDraft: Draft = { values: {}, choice: {}, done: {} };

function load<T>(key: string, fallback: T): T {
	try {
		const raw = localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as T) : fallback;
	} catch {
		return fallback;
	}
}

const itemKey = (item: Item) => item[0].id;

/** Number of sets, read from a target like "3 × 5–8"; 1 if there is none. */
const setsOf = (v: Variant) => Number(v.target.match(/^(\d+)\s*×/)?.[1] ?? 1);

const unitLabels: Record<Unit, string> = {
	reps: "",
	sec: " s",
	min: " min",
	m: " m",
};
const unitLabel = (unit: Unit) => unitLabels[unit];

function isoDate(d: Date): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

type Props = {
	blocks: Block[];
	/** localStorage key prefix, e.g. "workout" */
	storageKey: string;
	/** Translation namespace holding title, summaryTitle and tips.* */
	ns: string;
	tips: string[];
	/** Days until the next session is suggested, from–to (default 2–3) */
	restDays?: [number, number];
	/** Optional content above the log, e.g. a collapsed explanation */
	intro?: ReactNode;
	/** Optional content below the log, e.g. sources */
	footer?: ReactNode;
};

/** Shared exercise log: per-set inputs, copyable summary, last-time hints. */
export default function ExerciseLog({
	blocks,
	storageKey,
	ns,
	tips,
	restDays = [2, 3],
	intro,
	footer,
}: Props) {
	const { t, i18n } = useTranslation();
	const lang = i18n.language;
	const DRAFT_KEY = `${storageKey}:draft:v2`;
	const LAST_KEY = `${storageKey}:last:v2`;

	const [draft, setDraft] = useState<Draft>(() => load(DRAFT_KEY, emptyDraft));
	const [last, setLast] = useState<Last | null>(() => load(LAST_KEY, null));
	const [finished, setFinished] = useState(false);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
	}, [draft, DRAFT_KEY]);

	const selected = (item: Item) =>
		item.find((v) => v.id === draft.choice[itemKey(item)]) ?? item[0];

	const setValue = (block: Block, v: Variant, index: number, value: string) =>
		setDraft((d) => {
			const sets = Array.from(
				{ length: setsOf(v) },
				(_, i) => d.values[v.id]?.[i] ?? "",
			);
			sets[index] = value;
			return {
				...d,
				values: { ...d.values, [v.id]: sets },
				done: value ? { ...d.done, [block.id]: true } : d.done,
			};
		});

	const toggleDone = (id: string) =>
		setDraft((d) => ({ ...d, done: { ...d.done, [id]: !d.done[id] } }));

	const pick = (item: Item, id: string) =>
		setDraft((d) => ({ ...d, choice: { ...d.choice, [itemKey(item)]: id } }));

	const doneCount = blocks.filter((b) => draft.done[b.id]).length;

	const summary = useMemo(() => {
		const today = new Date();
		const dayMs = 24 * 60 * 60 * 1000;
		const fmt = new Intl.DateTimeFormat(lang === "en" ? "en-SE" : "sv-SE", {
			weekday: "short",
			day: "numeric",
			month: "short",
		});
		const lines = [`${t(`${ns}.summaryTitle`)} ${isoDate(today)}`];
		for (const block of blocks) {
			const parts: string[] = [];
			for (const item of block.items) {
				const v =
					item.find((x) => x.id === draft.choice[itemKey(item)]) ?? item[0];
				const sets = [...(draft.values[v.id] ?? [])];
				while (sets.length && !sets[sets.length - 1]) sets.pop();
				if (v.track !== false && sets.length) {
					const nums = sets.map((x) => x || "–").join("/");
					parts.push(`${tl(v.name, lang)} ${nums}${unitLabel(v.unit)}`);
				}
			}
			if (parts.length) {
				lines.push(`${tl(block.title, lang)}: ${parts.join(" · ")}`);
			} else if (draft.done[block.id]) {
				lines.push(`${tl(block.title, lang)}: ✓`);
			}
		}
		lines.push(
			t("workout.nextSession", {
				from: fmt.format(new Date(today.getTime() + restDays[0] * dayMs)),
				to: fmt.format(new Date(today.getTime() + restDays[1] * dayMs)),
			}),
		);
		return lines.join("\n");
	}, [draft, lang, t, blocks, ns, restDays]);

	const finish = () => {
		const next: Last = { date: isoDate(new Date()), values: draft.values };
		localStorage.setItem(LAST_KEY, JSON.stringify(next));
		setLast(next);
		setFinished(true);
	};

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(summary);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard unavailable: the text is visible and selectable.
		}
	};

	const reset = () => {
		setDraft(emptyDraft);
		setFinished(false);
		setCopied(false);
	};

	return (
		<main className="container max-w-xl mx-auto px-4 py-6 pb-16">
			<h1 className="text-2xl font-bold text-gray-900 dark:text-white">
				{t(`${ns}.title`)}
			</h1>
			<ul className="flex flex-wrap gap-2 mt-3 mb-4">
				{tips.map((k) => (
					<li
						key={k}
						className="rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs font-medium px-3 py-1"
					>
						{t(`${ns}.tips.${k}`)}
					</li>
				))}
			</ul>

			{intro}

			<div
				className="h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 mb-5 overflow-hidden"
				role="progressbar"
				aria-valuemin={0}
				aria-valuemax={blocks.length}
				aria-valuenow={doneCount}
				aria-label={t("workout.progress")}
			>
				<div
					className="h-full bg-green-500 transition-all"
					style={{ width: `${(doneCount / blocks.length) * 100}%` }}
				/>
			</div>

			<ol className="space-y-3">
				{blocks.map((block, i) => {
					const done = !!draft.done[block.id];
					return (
						<li
							key={block.id}
							className={`rounded-xl bg-white dark:bg-gray-800 shadow-sm p-4 border-l-4 ${
								done
									? "border-green-500"
									: "border-transparent dark:border-transparent"
							}`}
						>
							<div className="flex items-center gap-3 mb-3">
								<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-200">
									{i + 1}
								</span>
								<h2 className="flex-1 font-semibold text-gray-900 dark:text-white">
									{tl(block.title, lang)}
								</h2>
								<button
									type="button"
									onClick={() => toggleDone(block.id)}
									aria-pressed={done}
									aria-label={t("workout.markDone")}
									className={`h-8 w-8 rounded-full border-2 flex items-center justify-center text-base transition-colors ${
										done
											? "bg-green-500 border-green-500 text-white"
											: "border-gray-300 dark:border-gray-600 text-transparent hover:border-green-500"
									}`}
								>
									✓
								</button>
							</div>

							{block.info && (
								<details className="mb-3 -mt-1 text-sm text-gray-600 dark:text-gray-400">
									<summary className="cursor-pointer text-xs text-gray-500 dark:text-gray-400">
										{t("workout.moreInfo")}
									</summary>
									<p className="mt-1">{tl(block.info, lang)}</p>
								</details>
							)}

							<div className="space-y-3">
								{block.items.map((item) => {
									const v = selected(item);
									const tracked = v.track !== false;
									return (
										<div key={itemKey(item)}>
											{item.length > 1 && (
												<div className="flex flex-wrap gap-1.5 mb-2">
													{item.map((opt) => (
														<button
															type="button"
															key={opt.id}
															onClick={() => pick(item, opt.id)}
															aria-pressed={opt.id === v.id}
															className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
																opt.id === v.id
																	? "bg-blue-600 text-white"
																	: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
															}`}
														>
															{tl(opt.name, lang)}
														</button>
													))}
												</div>
											)}
											<div>
												{item.length === 1 && (
													<p className="font-medium text-gray-900 dark:text-gray-100">
														{tl(v.name, lang)}
													</p>
												)}
												<p className="text-sm text-gray-600 dark:text-gray-400">
													<span className="font-semibold text-gray-800 dark:text-gray-200">
														{v.target}
													</span>
													{v.unit !== "reps" && unitLabel(v.unit)}
													{v.cue && ` · ${tl(v.cue, lang)}`}
												</p>
												{tracked && (
													<div className="flex items-center gap-2 mt-2">
														{Array.from({ length: setsOf(v) }, (_, n) => (
															<input
																// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length list of sets
																key={`${v.id}-${n}`}
																type="number"
																inputMode="numeric"
																min="0"
																value={draft.values[v.id]?.[n] ?? ""}
																placeholder={last?.values[v.id]?.[n] || "–"}
																onChange={(e) =>
																	setValue(block, v, n, e.target.value)
																}
																aria-label={`${tl(v.name, lang)}: ${t("workout.set", { n: n + 1 })}`}
																className="w-14 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-1 py-1.5 text-center text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
															/>
														))}
														<span className="text-xs text-gray-500 dark:text-gray-400">
															{t(`workout.unit.${v.unit}`)}
														</span>
													</div>
												)}
											</div>
										</div>
									);
								})}
							</div>
						</li>
					);
				})}
			</ol>

			{!finished ? (
				<button
					type="button"
					onClick={finish}
					className="mt-6 w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 transition-colors"
				>
					{t("workout.finish")}
				</button>
			) : (
				<section className="mt-6 rounded-xl bg-white dark:bg-gray-800 shadow-sm p-4">
					<h2 className="font-semibold text-gray-900 dark:text-white mb-2">
						{t("workout.summary")}
					</h2>
					<pre className="whitespace-pre-wrap break-words text-sm text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-900 rounded-md p-3 select-all font-sans">
						{summary}
					</pre>
					<div className="flex gap-2 mt-3">
						<button
							type="button"
							onClick={copy}
							className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 transition-colors"
						>
							{copied ? t("workout.copied") : t("workout.copy")}
						</button>
						<button
							type="button"
							onClick={reset}
							className="rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium px-4 py-2.5"
						>
							{t("workout.reset")}
						</button>
					</div>
				</section>
			)}
			{footer}
		</main>
	);
}
