import { data } from "react-router-dom";

function PropDrilling(){
    return(
        <div>
            <h1>Component A</h1>
            <ChildComponent data="React.js"/>
        </div>
    );
};
export default PropDrilling;

function ChildComponent(props){
    return(
        <div>
            <h1>hello i am component B</h1>
            <GrandComponent data={props.data}/>
        </div>
    );
};

function GrandComponent(props){
    return(
        <>
        <h1>hello i am component C</h1>
        <GrandGrandComponent data={props.data}/>
        </>
    );
};

function GrandGrandComponent(props){
    return(
        <>
        <h1>hello i am {props.data}</h1>
        </>
    );
};

















export {ChildComponent,GrandComponent,GrandGrandComponent};