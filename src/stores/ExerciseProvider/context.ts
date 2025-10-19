import { createContext } from "react"

const dumbells = [5, 7.5, 10, 15, 20, 25, 30, 35, 40, 45, 50]
const blocks = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]

export const exercises_raw: Record<string,
    {
        selected_weights: Record<number, { reps: number, sets: number }>,
        weights: number[],
        group: string,
    }> = {
    forearm: {
        weights: dumbells,
        group: 'arms',
        selected_weights: {},
    },
    bicep: {
        weights: dumbells,
        group: 'arms',
        selected_weights: {},
    },
    tricep: {
        weights: blocks,
        group: 'arms',
        selected_weights: {},
    },
    shoulder: {
        weights: blocks,
        group: 'arms',
        selected_weights: {},
    },
    chest: {
        weights: blocks,
        group: 'torse',
        selected_weights: {},
    },
    back: {
        weights: blocks,
        group: 'torso',
        selected_weights: {},
    },
    thigh: {
        weights: blocks,
        group: 'legs',
        selected_weights: {},
    },
    calf: {
        weights: blocks,
        group: 'legs',
        selected_weights: {},
    }
}
export type ExercisesType = typeof exercises_raw


export type ExerciseContextType = {
    exercises: Partial<ExercisesType>
    selectedExercise: Partial<ExercisesType>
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
    saveToLocalStorage: () => void
    getFromLocalStorage: () => void
}

export const ExerciseContext = createContext<ExerciseContextType>({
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
    getCurrentVolume: () => 0,
    saveToLocalStorage: () => { },
    getFromLocalStorage: () => { },
});