import { useContext } from "react";
import { ExerciseContext } from "../stores/ExerciseProvider";
import Toggle from "./toggle";

export default function WeightsPicker({name, weights}:{name:string, weights:number[]}) {
    const {toggleWeight} = useContext(ExerciseContext);
    console.log(weights)
    return (
        <div
            className="p-5 bg-gray-800 rounded-md flex flex-col gap-5"
        >
            <h3 className="font-bold text-center">{name.toUpperCase()}</h3>
            <div
                className="flex flex-wrap gap-5 justify-center"
            >
                {
                    weights.map((weight) =>
                        <div
                            key={weight}
                        >
                            <Toggle
                                click={() => { toggleWeight(name,weight) }}
                            >{weight}</Toggle>
                        </div>
                    )
                }
            </div>
        </div>
    )
}