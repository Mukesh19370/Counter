import { useContext } from "react";
import  { BioContext } from "./Index";
import useBioContext from "./Index"



function About(){

    // const {myName,myAge}=useContext(BioContext);
    const {myName,myAge}=useBioContext();
    return(
        <>
        <h1>Hello about myname is {myName}. My age is {myAge}</h1>
        </>
    );
};
export default About;