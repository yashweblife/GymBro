import { useContext } from "react";
import ExerciseCard from "../components/exercise-card";
import { ExerciseContext } from "../stores/ExerciseProvider";

export default function Page() {
    const { selectedExercise } = useContext(ExerciseContext);
    return (
        <div
            className="p-5 flex flex-col gap-5"
        >
            {selectedExercise && Object.keys(selectedExercise).map((name) =>
                <ExerciseCard key={name} name={name} exercise={selectedExercise} />
            )}
        </div>
    )
}