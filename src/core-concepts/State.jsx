import { useState } from "react";

export default function UseState () {

    const[count, setcount] = useState (0)

    function dynamiccount(){
        setcount(count +1)
    }

        return(
        <>
        <h1>I'm using State Component{count}</h1>

        <button onClick={dynamiccount}>Click Me</button>
        </>
    );
}
export function Message() {

    let [msg, setmsg] = useState ("I'm 1st statement")

    function updatedstatement(){
        setmsg("I'm 2nd statement")
    }

    return(
        <>
        
        <h1>I'm using a statment</h1>

        <p>Message: {msg} </p>

        <button onClick={updatedstatement}>change statement</button>
    </>
    )
}