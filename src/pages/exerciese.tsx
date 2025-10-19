import { useContext } from "react";
import { Link } from "react-router-dom";
import ExerciseCard from "../components/exercise-card";
import { ExerciseContext } from "../stores/ExerciseProvider";

export default function Page() {
    const { selectedExercise, saveToLocalStorage } = useContext(ExerciseContext);

    return (
        <div
            className="p-5 flex flex-col gap-5"
        >
            <header className="flex justify-between items-center">
                <Link to="/">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                    </svg>
                </Link>
                {/* <h1 className="font-bold text-2xl">Exericse!</h1> */}
                <button
                    className="p-2 bg-sky-800 rounded-full flex gap-2 items-center justify-center max-w-[200px] place-self-end shadow-2xl"
                    onClick={() => saveToLocalStorage()}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" />
                    </svg>
                    <p>
                        Save Progress
                    </p>
                </button>
            </header>
            <div
                className="flex flex-col gap-5 md:flex-row flex-wrap justify-center"
            >
                {selectedExercise && Object.keys(selectedExercise).map((name) =>
                    <ExerciseCard key={name} name={name} exercise={selectedExercise} />
                )}
            </div>
        </div>
    )
}