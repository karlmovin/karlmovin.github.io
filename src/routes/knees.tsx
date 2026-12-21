import ExerciseLog from "../components/ExerciseLog";
import { blocks } from "../data/knees";

export default function Knees() {
	return (
		<ExerciseLog
			blocks={blocks}
			storageKey="knees"
			ns="knees"
			tips={["freq", "pain", "tempo"]}
		/>
	);
}
