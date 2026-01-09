import { useState } from "react"


export default function StateHook(){
  const[currentstatus,updatedstatus]= useState("ON")

//   function togglestatus(){
//      updatedstatus(
//         function(prestatus){
//          if(prestatus == "OFF"){
//             return("ON")
//         }else{
//             return("OFF")
//         }
//     }
//      )
//   }
   

//use arrow function with ternary operator

    function togglestatus(){
        updatedstatus(currentstatus=>currentstatus=="ON"?"OFF":"ON");//?(if),:(else)
    }

    return(
        <>
        <h1>StateHook's Toogling {currentstatus} </h1>

        {currentstatus=="ON" ?<p>if true shows me</p> : null}

        {currentstatus=="ON" && <p>show me</p>}  

        <button onClick={togglestatus}>Toogle me</button>

     
    </>
    )
}