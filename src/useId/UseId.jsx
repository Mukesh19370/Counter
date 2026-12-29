import { useId } from "react";

function UseId(){
    const id = useId();

    return(
        <div>
            <form  >
                <label htmlFor={id + "usernameId"}> Username:</label>
                <input type="text" id={id + "usernameId"} name="name"  />
                <br />
                <label htmlFor={id + "emailId"}>Email:</label>
                <input type="email" id={id + "emailId"} name="email" />
                <br />
                <label htmlFor={id + "passwordId"}> Password:</label>
                <input type="password" id={id + "passwordId"}  name="password"/>
                <br />
                <button type="submit">Submit</button>
            </form>

        </div>
    );
};
export default UseId;
