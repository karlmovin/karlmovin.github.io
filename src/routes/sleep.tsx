import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfoBox from "../components/InfoBox";
import Sources, { type Source } from "../components/Sources";
import { t as tl } from "../data/i18n-helpers";
import {
	breathing,
	calmPlace,
	military,
	more,
	prep,
	relaxation,
} from "../data/sleep";

type Method = "breathing" | "relax" | "military" | "calm";

type Step = {
	label: string;
	/** Secondary line, e.g. "Spänn" / "Släpp" */
	kind?: string;
	secs: number;
	scale: number;
	progress?: string;
};

const sources: Source[] = [
	{
		href: "https://www.healthline.com/health/healthy-sleep/fall-asleep-fast",
		label: "Healthline: How to Fall Asleep in 10, 60, or 120 Seconds",
	},
];

export default function Sleep() {
	const { t, i18n } = useTranslation();
	const lang = i18n.language;

	const [method, setMethod] = useState<Method>("breathing");
	const [run, setRun] = useState<{ i: number; left: number } | null>(null);

	const steps: Step[] = useMemo(() => {
		if (method === "breathing") {
			return Array.from({ length: breathing.cycles }, (_, c) =>
				breathing.phases.map((p) => ({
					label: tl(p.label, lang),
					secs: p.secs,
					scale: p.scale,
					progress: t("sleep.cycle", { n: c + 1, total: breathing.cycles }),
				})),
			).flat();
		}
		if (method === "relax") {
			return relaxation.groups.flatMap((g, n) => {
				const progress = t("sleep.cycle", {
					n: n + 1,
					total: relaxation.groups.length,
				});
				return [
					{
						label: tl(g.name, lang),
						kind: t("sleep.tense"),
						secs: relaxation.tenseSecs,
						scale: 1,
						progress,
					},
					{
						label: tl(g.name, lang),
						kind: t("sleep.release"),
						secs: relaxation.relaxSecs,
						scale: 0.5,
						progress,
					},
				];
			});
		}
		return [];
	}, [method, lang, t]);

	const finished = run !== null && run.i >= steps.length;
	const active = run !== null && !finished;

	useEffect(() => {
		if (!active) return;
		const id = setInterval(() => {
			setRun((r) => {
				if (!r) return r;
				if (r.left > 1) return { i: r.i, left: r.left - 1 };
				const next = r.i + 1;
				return { i: next, left: steps[next]?.secs ?? 0 };
			});
		}, 1000);
		return () => clearInterval(id);
	}, [active, steps]);

	const start = () => setRun({ i: 0, left: steps[0].secs });
	const stop = () => setRun(null);
	const choose = (m: Method) => {
		setMethod(m);
		setRun(null);
	};

	const guided = method === "breathing" || method === "relax";
	const step = active ? steps[run.i] : null;
	const totalSecs = steps.reduce((sum, s) => sum + s.secs, 0);

	const methods: Method[] = ["breathing", "relax", "military", "calm"];
	const btn = "rounded-xl font-semibold py-3 transition-colors";

	return (
		<main className="container max-w-xl mx-auto px-4 py-6 pb-16">
			<h1 className="text-2xl font-bold text-gray-900 dark:text-white">
				{t("sleep.title")}
			</h1>
			<p className="text-gray-600 dark:text-gray-400 mt-1 mb-4">
				{t("sleep.intro")}
			</p>

			<div className="grid grid-cols-2 gap-2 mb-4">
				{methods.map((m) => (
					<button
						type="button"
						key={m}
						onClick={() => choose(m)}
						aria-pressed={method === m}
						className={`rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
							method === m
								? "bg-blue-600 text-white"
								: "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-sm"
						}`}
					>
						{t(`sleep.methods.${m}`)}
					</button>
				))}
			</div>

			<section className="rounded-xl bg-white dark:bg-gray-800 shadow-sm p-5 mb-4">
				{guided ? (
					<>
						<div className="flex justify-center my-4" aria-hidden="true">
							<div className="flex h-48 w-48 items-center justify-center">
								<div
									className="h-48 w-48 rounded-full bg-blue-200/70 dark:bg-blue-900/50 motion-reduce:transition-none"
									style={{
										transform: `scale(${step ? step.scale : 0.5})`,
										transitionProperty: "transform",
										transitionTimingFunction: "linear",
										transitionDuration: `${step ? step.secs : 0}s`,
									}}
								/>
							</div>
						</div>

						{active && step ? (
							<div className="text-center">
								<p className="text-xs text-gray-500 dark:text-gray-400">
									{step.progress}
								</p>
								{step.kind && (
									<p className="text-lg font-semibold text-blue-700 dark:text-blue-300">
										{step.kind}
									</p>
								)}
								<p className="text-lg text-gray-900 dark:text-white">
									{step.label}
								</p>
								<p className="text-5xl font-bold tabular-nums text-gray-900 dark:text-white my-3">
									{run.left}
								</p>
								<button
									type="button"
									onClick={stop}
									className={`${btn} w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium`}
								>
									{t("sleep.stop")}
								</button>
							</div>
						) : (
							<div className="text-center">
								{finished && (
									<p className="font-semibold text-green-700 dark:text-green-400 mb-2">
										{t("sleep.done")}
									</p>
								)}
								<p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
									{tl(
										method === "breathing" ? breathing.intro : relaxation.intro,
										lang,
									)}
								</p>
								<button
									type="button"
									onClick={start}
									className={`${btn} w-full bg-blue-600 hover:bg-blue-700 text-white`}
								>
									{finished
										? t("sleep.again")
										: `${t("sleep.start")} · ${t("sleep.minutes", { n: Math.round(totalSecs / 60) })}`}
								</button>
								{method === "breathing" && (
									<p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
										{t("sleep.breathingCaution")}
									</p>
								)}
							</div>
						)}
					</>
				) : method === "military" ? (
					<>
						<ol className="space-y-2 text-gray-800 dark:text-gray-200 list-decimal pl-5">
							{military.map((s) => (
								<li key={s.en}>{tl(s, lang)}</li>
							))}
						</ol>
						<p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
							{t("sleep.militaryNote")}
						</p>
					</>
				) : (
					<p className="text-gray-800 dark:text-gray-200">
						{tl(calmPlace, lang)}
					</p>
				)}
			</section>

			<InfoBox title={t("sleep.prepTitle")}>
				{prep.map((p) => tl(p, lang)).join(" ")}
			</InfoBox>

			<details className="mb-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm p-3 text-sm text-gray-600 dark:text-gray-400">
				<summary className="cursor-pointer font-medium text-gray-800 dark:text-gray-200">
					{t("sleep.moreTitle")}
				</summary>
				<div className="mt-2 space-y-3">
					{more.map((m) => (
						<div key={m.id}>
							<p className="font-medium text-gray-800 dark:text-gray-200">
								{tl(m.title, lang)}
							</p>
							<p>{tl(m.text, lang)}</p>
						</div>
					))}
				</div>
			</details>

			<Sources sources={sources} note={t("sleep.sourcesNote")} />
		</main>
	);
}
