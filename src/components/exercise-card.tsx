import { useContext } from "react";
import { type ExercisesType, ExerciseContext } from "../stores/ExerciseProvider";
import WeightBar from "./weight-bar";

export default function ExerciseCard({ name, exercise }: { name: string, exercise: ExercisesType }) {
    const { getCurrentVolume } = useContext(ExerciseContext);

    return (
        <div>
            <h2>
                {name.toUpperCase()}
            </h2>
            <div>
                <div className="bg-gray-800 p-5">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Weight</th>
                                <th>Reps</th>
                                <th>Sets</th>
                            </tr>
                        </thead>
                        {Object.keys(exercise[name].selected_weights).map(Number).map((weight) =>
                            <tbody>
                                <WeightBar key={weight} name={name} exercise={exercise} weight={weight} />
                            </tbody>
                        )}
                    </table>
                    Current Volume: {getCurrentVolume(name)}
                </div>
            </div>
        </div>
    )
}