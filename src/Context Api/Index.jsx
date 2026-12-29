import { Children, createContext, useContext } from "react";




//1st step
export const BioContext = createContext();

// 2nd step
export const BioProvider = ({children}) =>{
    const myName="mukesh";
    const myAge=30;

    return(
        <BioContext.Provider value={{myName,myAge}}>
            {children}
        </BioContext.Provider>
    );
};



//custom hooks
function useBioContext(){
    const context=useContext(BioContext); 
    if(context === undefined){
        throw new Error("Component must be wrapped with BioProvider")
    }
    return context;
};
export default useBioContext;