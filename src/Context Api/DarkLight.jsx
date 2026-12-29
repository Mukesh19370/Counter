import { createContext, useState } from "react";




export const ThemeContext = createContext();



function ThemeProvider({children}){

    const [theme,setTheme]=useState('dark');

    return(
        <>
        <ThemeContext.Provider value={{theme}}>
        {children}
        </ThemeContext.Provider>
        </>
    );
};


//creating a component
function DarkLight(){
    return(
        <div>
            <h1>Dark light mode website</h1>
            <p>hello my react version 19 !</p>
            <button>switch to light mode</button>
        </div>
    );
};
export {DarkLight,ThemeProvider}