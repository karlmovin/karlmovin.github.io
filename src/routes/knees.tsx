import { useTranslation } from "react-i18next";
import ExerciseLog from "../components/ExerciseLog";
import { blocks } from "../data/knees";

const sources = [
	{
		href: "https://thecharlotteathlete.com/how-to-bulletproof-your-knees/",
		label: "The Charlotte Athlete: How to Bulletproof Your Knees",
	},
	{
		href: "https://www.sportsrehabexpert.com/Bulletproof-Knees-Blueprint.pdf",
		label: "Sports Rehab Expert: Bulletproof Knees Blueprint (PDF)",
	},
];

export default function Knees() {
	const { t } = useTranslation();
	return (
		<ExerciseLog
			blocks={blocks}
			storageKey="knees"
			ns="knees"
			tips={["freq", "pain", "tempo"]}
			intro={
				<details className="mb-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm p-3 text-sm text-gray-600 dark:text-gray-400">
					<summary className="cursor-pointer font-medium text-gray-800 dark:text-gray-200">
						{t("knees.whyTitle")}
					</summary>
					<p className="mt-2">{t("knees.why")}</p>
				</details>
			}
			footer={
				<section className="mt-8 text-sm text-gray-600 dark:text-gray-400">
					<h2 className="font-semibold text-gray-900 dark:text-white mb-1">
						{t("knees.sources")}
					</h2>
					<ul className="space-y-1 mb-2">
						{sources.map((s) => (
							<li key={s.href}>
								<a
									href={s.href}
									target="_blank"
									rel="noopener noreferrer"
									className="text-blue-700 dark:text-blue-300 underline"
								>
									{s.label}
								</a>
							</li>
						))}
					</ul>
					<p>{t("knees.sourcesNote")}</p>
				</section>
			}
		/>
	);
}
