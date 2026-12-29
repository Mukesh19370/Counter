import { useContext } from "react";
import  { BioContext } from "./Index";
import useBioContext from "./Index";


function Home(){
    // const {myName,myAge}=useContext(BioContext);
    const {myName,myAge}=useBioContext();
    return(
        <>
        <h1>Hello Context API. My name is {myName}. My age is {myAge}</h1>
        </>
    );
};
export default Home;