import { useEffect ,useState} from "react";

function CleanUp(){

    const[count,setCount]=useState(0);

    useEffect(()=>{
        const timer=setInterval(()=>{
            setCount((prev)=>prev+1);
        },1000);

        return()=>clearInterval(timer);
    },[]);
    return(
        <div>
            <h1>My Channel Subscribers</h1>
            <h3>{count}</h3>
            <p>Subscribers <br />Realtime Counter</p>

        </div>
    );
}
export default CleanUp;


