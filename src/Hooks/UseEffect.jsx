import { useEffect, useState } from "react"

export default function UseEffectExample() {

    const [data, setdata] = useState(null);
    const [error, seterror] = useState(false);
    const [loading, setloading] = useState(null);

    function fetcheddata () {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => response.json())
        .then((data) => {
            setdata(data)
            setloading(loading)
        })
        .catch((errr) => {
            seterror(error)
            setloading(loading)
        })
    }

    useEffect(() => {
        fetcheddata();
    }, [])

    if(loading) return <>Loading...</>
    if(error) return <>{error.message}</>

    return (
        <>

        <h1>Fetched Data</h1>

        <ul>
            {data && data.map((item) => {return <li key={item.id}>
                <h1>{item.title}</h1>
                <p>{item.body}</p>
            </li>})}

        </ul>

        </>
    ) 
}