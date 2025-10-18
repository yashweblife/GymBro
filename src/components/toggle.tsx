import { useState } from "react";

export default function Toggle({children, click}:{children:React.ReactNode;click?:()=>void}){
    const [state, setState] = useState(false)
    const defaultClasses = 'text-white font-bold py-2 px-4 rounded-full hover:bg-blue-700'
    const offClasses = 'bg-gray-200 dark:bg-gray-700'
    const onClasses = 'bg-blue-500 dark:bg-blue-600'
    const finalClasses = [defaultClasses, state?onClasses:offClasses].join(' ')
    return(
        <button
            className={finalClasses}
            onClick={()=>{
                if(click) click()
                setState((prev)=>!prev)
            }}
        >
            {children}
        </button>
    )
}