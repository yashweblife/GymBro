import { createContext, useState } from "react";
const dumbells = [5, 7.5, 10, 15, 20, 25, 30, 35, 40, 45, 50]
const blocks = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]

const exercises_raw: Record<string, {
    selected_weights: Record<number,{ reps: number, sets: number }>,
    weights: number[],
    group: string,
    volume: number
}> = {
    forearm: {
        weights: dumbells,
        group: 'arms',
        selected_weights: {},
        volume: 0,
    },
    bicep: {
        weights: dumbells,
        group: 'arms',
        selected_weights: {},
        volume: 0,
    },
    tricep: {
        weights: dumbells,
        group: 'arms',
        selected_weights: {},
        volume: 0,
    },
    shoulder: {
        weights: blocks,
        group: 'arms',
        selected_weights: {},
        volume:0
    },
    chest: {
        weights: blocks,
        group: 'torse',
        selected_weights: {},
        volume:0
    },
    back: {
        weights: blocks,
        group: 'torso',
        selected_weights: {},
        volume:0
    },
    thigh: {
        weights: blocks,
        group: 'legs',
        selected_weights: {},
        volume:0
    },
    calf: {
        weights: blocks,
        group: 'legs',
        selected_weights: {},
        volume:0
    }
}
export type ExercisesType = typeof exercises_raw
type ExerciseContextType = {
    exercises: ExercisesType
    selectedExercise: ExercisesType
    addExercise: (name: string) => void
    removeExercise: (name: string) => void
    toggleExercise: (name: string) => void
    addWeightToExercise: (name: string, weight: number) => void
    removeWeightFromExercise: (name: string, weight: number) => void
    toggleWeight: (name: string, weight: number) => void
    addRepsOnExercise: (name: string, weight: number, by?: number) => void
    addSetsOnExercise: (name: string, weight: number, by?: number) => void
    getCurrentSet: (name: string, weight: number) => number
    getCurrentVolume: (name: string) => number
}

const ExerciseContext = createContext<ExerciseContextType>({
    exercises: {},
    selectedExercise: {},
    addExercise: () => { },
    removeExercise: () => { },
    toggleExercise: () => { },
    addWeightToExercise: () => { },
    removeWeightFromExercise: () => { },
    toggleWeight: () => { },
    addRepsOnExercise: () => { },
    addSetsOnExercise: () => { },
    getCurrentSet: () => 0,
    getCurrentVolume: () => 0
});
export default function Provider({ children }: { children: React.ReactNode }) {
    const [selectedExercise, setSelectedExercise] = useState<ExercisesType>({});
    const [exercises] = useState<ExercisesType>({...exercises_raw});
    const addExercise = (name: string) => {
        setSelectedExercise((prev: ExercisesType) => ({ ...prev, [name]: exercises[name] }))
    }
    const removeExercise = (name: string) => {
        setSelectedExercise((prev: ExercisesType) => {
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
    const addWeightToExercise = (name: string, weight: number) => {
        setSelectedExercise((prev: ExercisesType) => {
            const copy = { ...prev }
            copy[name].selected_weights[weight] = ({reps:0, sets:0})
            return copy
        })
    }
    const removeWeightFromExercise = (name: string, weight: number) => {
        setSelectedExercise((prev: ExercisesType) => {
            const copy = { ...prev }
            delete copy[name].selected_weights[weight]
            return copy
        })
    }
    const toggleWeight = (name: string, weight: number) => {
        if (selectedExercise[name].selected_weights[weight]) {
            removeWeightFromExercise(name, weight)
        } else {
            addWeightToExercise(name, weight)
        }
    }
    const addRepsOnExercise = (name: string, weight: number, by = 1) => { 
        setSelectedExercise((prev: ExercisesType) => {
            const copy = { ...prev }
            copy[name].selected_weights[weight].reps += by
            return copy
        })
        setCurrentVolume(name);
    }
    const addSetsOnExercise = (name: string, weight: number, by = 1) => {
        setSelectedExercise((prev: ExercisesType) => {
            const copy = { ...prev }
            copy[name].selected_weights[weight].sets += by
            return copy
        })
        setCurrentVolume(name);
    }
    const getCurrentSet = (name: string, weight: number) => {
        return selectedExercise[name].selected_weights[weight].sets
    }
    const setCurrentVolume = (name:string)=>{
        const exercise = {...selectedExercise[name]};
        let volume = 0;
        for(const weight of Object.keys(exercise.selected_weights).map(Number)){
            const reps = exercise.selected_weights[weight].reps;
            const sets = exercise.selected_weights[weight].sets;
            const vol = reps * sets * weight;
            volume += vol;
        }
        setSelectedExercise((prev: ExercisesType) => {
            const copy = { ...prev }
            copy[name].volume = volume;
            return copy
        })
    }
    const getCurrentVolume = (name:string)=>{
        return selectedExercise[name].volume 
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
        getCurrentVolume
    }
    return <ExerciseContext.Provider value={output}>{children}</ExerciseContext.Provider>;
}
export { ExerciseContext };
