import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { t as tl } from "../data/i18n-helpers";
import { type Stretch, stretches, totalSecs } from "../data/stretches";

type Mode = "quick" | "full";
type Step = { stretch: Stretch; side?: "left" | "right"; secs: number };
type Run = { i: number; left: number };

const listFor = (mode: Mode) =>
	mode === "quick" ? stretches.filter((s) => s.quick) : stretches;

const toSteps = (list: Stretch[]): Step[] =>
	list.flatMap((stretch) =>
		stretch.sides
			? (["left", "right"] as const).map((side) => ({
					stretch,
					side,
					secs: stretch.secs,
				}))
			: [{ stretch, secs: stretch.secs }],
	);

export default function StretchPage() {
	const { t, i18n } = useTranslation();
	const lang = i18n.language;

	const [mode, setMode] = useState<Mode>("quick");
	const [run, setRun] = useState<Run | null>(null);
	const [paused, setPaused] = useState(false);

	const list = listFor(mode);
	const steps = useMemo(() => toSteps(list), [list]);
	const finished = run !== null && run.i >= steps.length;

	useEffect(() => {
		if (!run || paused || finished) return;
		const id = setInterval(() => {
			setRun((r) => {
				if (!r) return r;
				if (r.left > 1) return { i: r.i, left: r.left - 1 };
				const next = r.i + 1;
				return { i: next, left: steps[next]?.secs ?? 0 };
			});
		}, 1000);
		return () => clearInterval(id);
	}, [run, paused, finished, steps]);

	// Short buzz when a new step starts (where supported)
	const stepIndex = run?.i;
	useEffect(() => {
		if (stepIndex !== undefined && stepIndex > 0) {
			navigator.vibrate?.(200);
		}
	}, [stepIndex]);

	const start = () => {
		setPaused(false);
		setRun({ i: 0, left: steps[0].secs });
	};
	const stop = () => setRun(null);
	const skip = () =>
		setRun((r) => (r ? { i: r.i + 1, left: steps[r.i + 1]?.secs ?? 0 } : r));

	const minutes = (list: Stretch[]) => Math.round(totalSecs(list) / 60);
	const btn = "rounded-xl font-semibold py-3 transition-colors";
	const primary = `${btn} bg-blue-600 hover:bg-blue-700 text-white`;
	const secondary = `${btn} bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium`;

	if (run && !finished) {
		const step = steps[run.i];
		return (
			<main className="container max-w-xl mx-auto px-4 py-6">
				<div className="rounded-xl bg-white dark:bg-gray-800 shadow-sm p-6 text-center">
					<p className="text-sm text-gray-500 dark:text-gray-400">
						{t("stretch.step", { n: run.i + 1, total: steps.length })}
					</p>
					<h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
						{tl(step.stretch.name, lang)}
					</h1>
					<p className="h-6 mt-1 font-medium text-blue-700 dark:text-blue-300">
						{step.side && t(`stretch.${step.side}`)}
					</p>
					<p
						className="text-7xl font-bold tabular-nums text-gray-900 dark:text-white my-6"
						aria-live="off"
					>
						{run.left}
					</p>
					<p className="text-gray-600 dark:text-gray-400 mb-6">
						{tl(step.stretch.cue, lang)}
					</p>
					<div className="grid grid-cols-3 gap-2">
						<button
							type="button"
							onClick={() => setPaused((p) => !p)}
							className={primary}
						>
							{paused ? t("stretch.resume") : t("stretch.pause")}
						</button>
						<button type="button" onClick={skip} className={secondary}>
							{t("stretch.skip")}
						</button>
						<button type="button" onClick={stop} className={secondary}>
							{t("stretch.stop")}
						</button>
					</div>
				</div>
			</main>
		);
	}

	return (
		<main className="container max-w-xl mx-auto px-4 py-6 pb-16">
			<h1 className="text-2xl font-bold text-gray-900 dark:text-white">
				{t("stretch.title")}
			</h1>
			<p className="text-gray-600 dark:text-gray-400 mt-1 mb-4">
				{t("stretch.tip")}
			</p>

			<div className="grid grid-cols-2 gap-2 mb-4">
				{(["quick", "full"] as const).map((m) => (
					<button
						type="button"
						key={m}
						onClick={() => {
							setMode(m);
							setRun(null);
						}}
						aria-pressed={mode === m}
						className={`rounded-xl py-3 font-semibold transition-colors ${
							mode === m
								? "bg-blue-600 text-white"
								: "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-sm"
						}`}
					>
						{t("stretch.minutes", { n: minutes(listFor(m)) })}
					</button>
				))}
			</div>

			{finished ? (
				<div className="rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 text-green-900 dark:text-green-100 p-4 mb-4 text-center">
					<p className="font-semibold">{t("stretch.done")}</p>
					<button
						type="button"
						onClick={start}
						className={`${primary} w-full mt-3`}
					>
						{t("stretch.again")}
					</button>
				</div>
			) : (
				<button
					type="button"
					onClick={start}
					className={`${primary} w-full mb-4`}
				>
					{t("stretch.start")}
				</button>
			)}

			<ol className="space-y-2">
				{list.map((s, i) => (
					<li
						key={s.id}
						className="flex gap-3 rounded-xl bg-white dark:bg-gray-800 shadow-sm p-3"
					>
						<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-200">
							{i + 1}
						</span>
						<div className="min-w-0">
							<p className="font-medium text-gray-900 dark:text-gray-100">
								{tl(s.name, lang)}{" "}
								<span className="text-sm font-normal text-gray-500 dark:text-gray-400">
									{s.sides
										? t("stretch.perSide", { s: s.secs })
										: t("stretch.secs", { s: s.secs })}
								</span>
							</p>
							<p className="text-sm text-gray-600 dark:text-gray-400">
								{tl(s.cue, lang)}
							</p>
						</div>
					</li>
				))}
			</ol>
		</main>
	);
}
