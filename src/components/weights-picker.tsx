import { useContext } from "react";
import { ExerciseContext } from "../stores/ExerciseProvider";
import Toggle from "./toggle";

export default function WeightsPicker({ name, weights }: { name: string, weights: number[] }) {
    const { toggleWeight, selectedExercise } = useContext(ExerciseContext);
    return (
        <div
            className="p-1 bg-gray-800 rounded-md flex flex-col gap-1"
        >
            <h3 className="font-bold text-center">{name.toUpperCase()}</h3>
            <div
                className="flex flex-wrap gap-2 justify-center"
            >
                {
                    weights.map((weight) =>
                        <div
                            key={weight}
                        >
                            <Toggle
                                initialState={selectedExercise[name]!.selected_weights[weight] ? true : false}
                                click={() => { toggleWeight(name, weight) }}
                            >{weight}</Toggle>
                        </div>
                    )
                }
            </div>
        </div>
    )
}