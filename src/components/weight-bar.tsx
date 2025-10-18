import { useContext } from "react";
import { ExerciseContext } from "../stores/ExerciseProvider";
import type { ExercisesType } from "../stores/ExerciseProvider/context";
import Counter from "./counter";

export default function WeightBar({name, exercise, weight}:{name:string, exercise:Partial<ExercisesType>, weight:number}) {
    const { addSetsOnExercise, addRepsOnExercise, getCurrentSet } = useContext(ExerciseContext);
    return (
        <tr>
            <td>{weight}</td>
            <td>
                <Counter value={exercise[name]!.selected_weights[weight].reps} add={() => {
                    addRepsOnExercise(name, weight, 5)
                }}
                    sub={() => {
                        addRepsOnExercise(name, weight, -5)
                    }}
                />
            </td>
            <td>
                <Counter value={getCurrentSet(name, weight)} add={() => {
                    addSetsOnExercise(name, weight, 1)
                }}
                    sub={() => {
                        addSetsOnExercise(name, weight, -1)
                    }}
                />
            </td>
        </tr>
    )
}