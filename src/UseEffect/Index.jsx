import { useEffect, useState } from "react";

function Index(){
    const[count,setCount]=useState(0);

    useEffect(()=>{
        console.log("count value",count);
    },[count]);

    return(
        <div>
            <h1>Hello, useEffect!</h1>
            <p>Count:{count}</p>
            <button onClick={()=> setCount(count+1)}>Increment</button>
        </div>
    );
}
export default Index;




//Time
// function Index() {
//   const [time, setTime] = useState(0);

//   useEffect(() => {
//     setInterval(() => {
//       const updatedTime = new Date();
//       setTime(updatedTime.toLocaleTimeString());
//     }, 1000);
//   }, []);

//   return (
//     <div>
//       <h1>Time:{time}</h1>
//     </div>
//   );
// }
// export default Index;
