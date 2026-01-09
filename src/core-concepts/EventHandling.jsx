import { useState } from "react"

export default function EventHandling(){
    
    const [message, setMessage] = useState("");


    function handlechange(event){
        //property used to read the current text/value from the input element that triggered the event.

        setMessage(event.target.value) //(From action -> input element -> current text)
    }


    return(


        <>
        <h1>Event Handling in App.jsx</h1>

        <input type="text" onChange={handlechange} placeholder="Enter Message" />

        <p>{message}</p>
        </>
    )
}

// Mouse Down

function Down() {
  const handleMouseDown = () => {
    console.log("Mouse button pressed!");
  };

  return (
    <button onMouseDown={handleMouseDown}>
      Press Mouse
    </button>
  );
}

// export default Down;
