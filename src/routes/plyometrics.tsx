import { useTranslation } from "react-i18next";
import ExerciseLog from "../components/ExerciseLog";
import InfoBox from "../components/InfoBox";
import Sources, { type Source } from "../components/Sources";
import { blocks } from "../data/plyometrics";

const sources: Source[] = [
	{
		href: "https://www.hss.edu/health-library/move-better/plyometrics-workouts-for-beginner",
		label: "HSS: A Beginner's Guide to Plyometrics Workouts",
	},
	{
		href: "https://www.health.harvard.edu/blog/plyometrics-three-explosive-exercises-even-beginners-can-try-202308022960",
		label:
			"Harvard Health: Plyometrics: Three explosive exercises even beginners can try",
	},
];

// Plyometrics 1-2 times a week, so suggest the next session 3-4 days out
const restDays: [number, number] = [3, 4];

export default function Plyometrics() {
	const { t } = useTranslation();
	return (
		<ExerciseLog
			blocks={blocks}
			storageKey="plyometrics"
			ns="plyometrics"
			tips={["freq", "surface", "landing"]}
			restDays={restDays}
			intro={
				<>
					<InfoBox title={t("plyometrics.whyTitle")}>
						{t("plyometrics.why")}
					</InfoBox>
					<InfoBox title={t("plyometrics.safetyTitle")}>
						{t("plyometrics.safety")}
					</InfoBox>
				</>
			}
			footer={<Sources sources={sources} note={t("plyometrics.sourcesNote")} />}
		/>
	);
}
