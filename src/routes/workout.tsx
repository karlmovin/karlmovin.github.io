import ExerciseLog from "../components/ExerciseLog";
import { blocks } from "../data/workout";

export default function Workout() {
	return (
		<ExerciseLog
			blocks={blocks}
			storageKey="workout"
			ns="workout"
			tips={["freq", "reserve", "tempo"]}
		/>
	);
}
