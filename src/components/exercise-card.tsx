import { useContext } from "react";
import { ExerciseContext } from "../stores/ExerciseProvider";
import type { ExercisesType } from "../stores/ExerciseProvider/context";
import WeightBar from "./weight-bar";

export default function ExerciseCard({ name, exercise }: { name: string, exercise: Partial<ExercisesType> }) {
    const { getCurrentVolume } = useContext(ExerciseContext);
    return (
        <div
            className="p-5 bg-gray-950 rounded-3xl flex flex-col gap-2 md:w-[450px]"
        >
            <header className="flex justify-between px-2">
                <h2>
                    {name.toUpperCase()}
                </h2>
                <p>
                    Current Volume: {getCurrentVolume(name)}
                </p>

            </header>
            <div>
                <div className="bg-gray-800 p-2 rounded-2xl md:h-max">
                    {Object.keys(exercise[name]!.selected_weights).length > 0 ?
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th>Weight</th>
                                    <th>Reps</th>
                                    <th>Sets</th>
                                </tr>
                            </thead>
                            {
                                Object.keys(exercise[name]!.selected_weights).map(Number).map((weight) =>
                                    <tbody key={weight}>
                                        <WeightBar key={weight} name={name} exercise={exercise} weight={weight} />
                                    </tbody>
                                )

                            }
                        </table>
                        : <p
                            className="text-white text-center text-2xl p-4"
                        >You didnt select weights for the {name}</p>}
                </div>
            </div>
        </div>
    )
}