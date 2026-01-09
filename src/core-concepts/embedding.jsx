export default function Embedding() {
    let name="Dhivya";
    console.log(name);

    return(
        <>
        <h1 style={{color:"blueviolet"}}>Hi I'm {name}</h1>
        </>
    )
}

export function Embedding2() {
    return(
        <>
        <h1 style={{fontFamily:"sans-serif", color:"blue"}}>I'm a second statement</h1>
        <h3 className="title">Welcome</h3>
        <button className="btn">submit</button>
        </>
    )
}