import { useTranslation } from "react-i18next";
import ExerciseLog from "../components/ExerciseLog";
import InfoBox from "../components/InfoBox";
import Sources, { type Source } from "../components/Sources";
import { blocks } from "../data/sandbag";

const sources: Source[] = [
	{
		href: "https://repfitness.com/blogs/training/sandbag-workout",
		label: "REP Fitness: Sandbag Workout",
	},
	{
		href: "https://www.boxrox.com/how-to-train-your-entire-body-with-a-sandbag-workout/",
		label: "BOXROX: How To Train Your Entire Body with a Sandbag",
	},
	{
		href: "https://www.garagegymreviews.com/best-sandbag-workouts",
		label: "Garage Gym Reviews: Best Sandbag Workouts",
	},
];

export default function Sandbag() {
	const { t } = useTranslation();
	return (
		<ExerciseLog
			blocks={blocks}
			storageKey="sandbag"
			ns="sandbag"
			tips={["freq", "reserve", "form"]}
			intro={
				<InfoBox title={t("sandbag.weightTitle")}>
					{t("sandbag.weight")}
				</InfoBox>
			}
			footer={<Sources sources={sources} note={t("sandbag.sourcesNote")} />}
		/>
	);
}
