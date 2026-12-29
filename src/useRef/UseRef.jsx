import { useRef } from "react";

function UseRef(){


    const username= useRef(null);
    const password= useRef(null);


    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(username.current.value, password.current.value);
    };
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h1>useRef</h1>
            <input type="text" placeholder="name" id="username" ref={username} />
            <br />
            <input type="password" placeholder="password" id="password" ref={password}  />
            <br />
            <button type="submit">Submit</button>
            </form>
        </div>
    );
};
export default UseRef;