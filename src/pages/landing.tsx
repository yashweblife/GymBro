import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import Toggle from "../components/toggle";
import WeightsPicker from "../components/weights-picker";
import { ExerciseContext } from "../stores/ExerciseProvider";


export default function Page() {
    const { exercises, toggleExercise, selectedExercise, getFromLocalStorage } = useContext(ExerciseContext);
    useEffect(() => { getFromLocalStorage() }, [])
    return (
        <div>
            <header>
                <h1
                    className='p-5 font-bold text-xl text-center md:text-5xl'
                >
                    The Gym App
                </h1>
            </header>
            <div
                className="flex flex-wrap gap-2 p-2 justify-center"
            >
                {
                    Object.keys(exercises).map((key) =>
                        <div key={key}>
                            <Toggle
                                initialState={selectedExercise[key] ? true : false}
                                click={() => toggleExercise(key)}
                            >{key.toUpperCase()}</Toggle>
                        </div>
                    )
                }
            </div>
            {
                Object.keys(selectedExercise).length > 0 &&
                <div
                    className="p-3 5 flex flex-col gap-3"
                >
                    <h2 className="font-bold text-md text-center md:text-3xl">
                        Configure Weights For Selected Exercises
                    </h2>
                    <div className="flex flex-wrap gap-3 p-3 5 flex-col md:flex-row md:justify-center">
                        {
                            Object.keys(selectedExercise).map((key) =>
                                <WeightsPicker
                                    key={key}
                                    name={key}
                                    weights={selectedExercise[key]!.weights}
                                />
                            )
                        }
                    </div>
                    <nav
                        className="flex justify-center"
                    >
                        <Link
                            to="/exercises"
                            className="bg-blue-500 text-center hover:bg-blue-700 text-white font-bold py-2 px-4 w-full rounded-full md:w-[300px]"
                        >
                            Proceed To Exercises
                        </Link>
                    </nav>
                </div>

            }
        </div>
    )
}