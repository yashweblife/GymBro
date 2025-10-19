import { useState } from "react";
import { type ExerciseContextType, type ExercisesType, ExerciseContext, exercises_raw } from "./context";

export default function Provider({ children }: { children: React.ReactNode }) {
    const [selectedExercise, setSelectedExercise] = useState<Partial<ExercisesType>>({});
    const [exercises] = useState<Partial<ExercisesType>>({ ...exercises_raw });
    const addExercise = (name: string) => {
        setSelectedExercise((prev: Partial<ExercisesType>) => ({ ...prev, [name]: exercises[name] }))
    }
    const removeExercise = (name: string) => {
        setSelectedExercise((prev: Partial<ExercisesType>) => {
            const copy = { ...prev }
            delete copy[name];
            return copy
        })
    }
    const toggleExercise = (name: string) => {
        if (selectedExercise[name]) {
            removeExercise(name)
        } else {
            addExercise(name)
        }
    }
    const addWeightToExercise = (muscleName: string, weight: number) => {
        setSelectedExercise((prev: Partial<ExercisesType>) => {
            const copy = structuredClone(prev)
            if (!copy[muscleName]) return copy;
            copy[muscleName].selected_weights[weight] = ({ reps: 0, sets: 0 })
            return copy
        })
    }
    const removeWeightFromExercise = (name: string, weight: number) => {
        setSelectedExercise((prev: Partial<ExercisesType>) => {
            const copy = { ...prev }
            delete copy[name]!.selected_weights[weight]
            return copy
        })
    }
    const toggleWeight = (name: string, weight: number) => {
        if (selectedExercise[name]!.selected_weights[weight]) {
            removeWeightFromExercise(name, weight)
        } else {
            addWeightToExercise(name, weight)
        }
    }
    const addRepsOnExercise = (name: string, weight: number, by = 1) => {
        setSelectedExercise(prev => {
            const copy = structuredClone(prev);
            const exercise = copy[name]!;
            const w = exercise.selected_weights[weight];
            w.reps += by;
            w.reps = Math.max(0, w.reps);
            return copy;
        });

    }
    const addSetsOnExercise = (name: string, weight: number, by = 1) => {
        setSelectedExercise((prev: Partial<ExercisesType>) => {
            const copy = structuredClone(prev);
            const exercise = copy[name]!;
            const w = exercise.selected_weights[weight];
            w.sets += by;
            w.sets = Math.max(0, w.sets);
            return copy;
        })
    }
    const getCurrentSet = (name: string, weight: number) => {
        return selectedExercise[name]!.selected_weights[weight].sets
    }
    const getCurrentVolume = (name: string) => {
        return Object.entries(selectedExercise[name]!.selected_weights)
            .map(([w, d]) => Number(w) * d.reps * d.sets)
            .reduce((a, b) => a + b, 0);
    }
    const saveToLocalStorage = () => {
        const data = selectedExercise
        localStorage.setItem('exercises', JSON.stringify(data))
        localStorage.setItem('metadata', JSON.stringify({ last_save_date: new Date() }))
    }
    const getFromLocalStorage = () => {
        const data = localStorage.getItem('exercises')
        if (data === null) return
        if (data) {
            setSelectedExercise(JSON.parse(data))
        }
    }
    const output: ExerciseContextType = {
        exercises,
        selectedExercise,
        addExercise,
        removeExercise,
        toggleExercise,
        addWeightToExercise,
        removeWeightFromExercise,
        toggleWeight,
        addRepsOnExercise,
        addSetsOnExercise,
        getCurrentSet,
        getCurrentVolume,
        saveToLocalStorage,
        getFromLocalStorage
    }
    return <ExerciseContext.Provider value={output}>{children}</ExerciseContext.Provider>;
}
export { ExerciseContext };
