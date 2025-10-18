import { useContext } from "react";
import { type ExercisesType, ExerciseContext } from "../stores/ExerciseProvider";
import Counter from "./counter";

export default function WeightBar({name, exercise, weight}:{name:string, exercise:ExercisesType, weight:number}) {
    const { addSetsOnExercise, addRepsOnExercise, getCurrentSet } = useContext(ExerciseContext);
    return (
        <tr>
            <td>{weight}</td>
            <td>
                <Counter value={exercise[name].selected_weights[weight].reps} add={() => {
                    addRepsOnExercise(name, weight, 1)
                }}
                    sub={() => {
                        addRepsOnExercise(name, weight, -1)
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