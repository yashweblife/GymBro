export default function Counter({value, add, sub}:{value:number;add:()=>void;sub:()=>void}) {
    return(
        <div
            className="flex items-center justify-between bg-blue-950 rounded-full max-w-[100px] my-2"
        >
            <button 
            className="w-10 bg-blue-900 rounded-full aspect-square"
             onClick={() =>sub()}>-</button>
            <span className="px-5">{value}</span>
            <button 
            className="w-10 bg-blue-900 rounded-full aspect-square"
             onClick={() => add()}>+</button>
        </div>
    )
}