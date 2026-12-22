import { useTranslation } from "react-i18next";
import ExerciseLog from "../components/ExerciseLog";
import InfoBox from "../components/InfoBox";
import Sources, { type Source } from "../components/Sources";
import { blocks } from "../data/knees";

const sources: Source[] = [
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
			intro={<InfoBox title={t("knees.whyTitle")}>{t("knees.why")}</InfoBox>}
			footer={<Sources sources={sources} note={t("knees.sourcesNote")} />}
		/>
	);
}
