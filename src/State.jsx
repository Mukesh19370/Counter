import { useState } from "react";

function State(){

    const[count,setCount]=useState(0);
    const handleButtonClick=() =>{
        setCount(() => count + 1);
    };
    return(
        <>
        <section style={{display:"flex", flexDirection:"column",alignItems:"center",marginTop:"150px"}}>
            <h1>{count}</h1>
            <button style={{width:"120px",height:"50px",background:"green"}} onClick={handleButtonClick}>Increment</button>
            {/* <button onClick={()=> setCount(count +1)}>Increment</button> */}
        </section>
        </>
    );
}
export default State;






















