import { useTranslation } from "react-i18next";
import ExerciseLog from "../components/ExerciseLog";
import InfoBox from "../components/InfoBox";
import Sources, { type Source } from "../components/Sources";
import { blocks } from "../data/kettlebell";

const sources: Source[] = [
	{
		href: "https://www.nuffieldhealth.com/article/kettlebell-exercises-for-a-great-workout",
		label: "Nuffield Health: 5 essential kettlebell lifts for a great workout",
	},
	{
		href: "https://barbend.com/the-complete-kettlebell-exercise-guide-for-beginners/",
		label: "BarBend: The Complete Kettlebell Exercise Guide for Beginners",
	},
	{
		href: "https://www.trxtraining.com/blogs/news/kettlebell-workout-for-beginners",
		label: "TRX: How to Build a Kettlebell Workout for Beginners",
	},
];

export default function Kettlebell() {
	const { t } = useTranslation();
	return (
		<ExerciseLog
			blocks={blocks}
			storageKey="kettlebell"
			ns="kettlebell"
			tips={["freq", "reserve", "form"]}
			intro={
				<InfoBox title={t("kettlebell.weightTitle")}>
					{t("kettlebell.weight")}
				</InfoBox>
			}
			footer={<Sources sources={sources} note={t("kettlebell.sourcesNote")} />}
		/>
	);
}
