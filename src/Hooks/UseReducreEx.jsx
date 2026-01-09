import { useReducer } from "react"

const initialcountvalue = {count: 0}

function dispatchfunction(state, action) {
    switch (action.type) {
        case "increment":
            return ({count: state.count+1})
        case "decrement":
            return ({count: state.count-1})
        default:
            break;
    }
}

export default function UseReducerEx() {

    const [state, dispatch] = useReducer(dispatchfunction, initialcountvalue)

    return (
        <>

        <h1>Use Reducer Count: {state.count}</h1>

        <button onClick={() => dispatch({type:"increment"})}>Increment</button> 

        <button onClick={() =>dispatch({type:"decrement"})}>Derement</button>

        </>
    )
}