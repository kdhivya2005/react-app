export default function ListExample(){

    const items = ['Apple', 'Banana', 'cherry'];


    return(
    <>
    <h1>List Example</h1>
    <ul>
     
      {/* {items.map((item, index) => <li key={index}>{item}</li>)} */}

     {items.map((fruits,index)=><li key={index}>{fruits}</li>)}
    </ul>
    </>
    );
}