import { lazy, Suspense, useState } from "react"


const LazyComponent=lazy(()=>import ("./lazyComponent"))

export default function Counter(){

const [state,setState]=useState(0)
    const increment=()=>{
        setState(state+1)
    }

    return(
        <div>
            <Suspense fallback={"Loding...."}>
            <h1>{state}</h1>
                        <LazyComponent/>

            <button onClick={increment}> click fn component</button>
            </Suspense>;
        </div>
    )

}