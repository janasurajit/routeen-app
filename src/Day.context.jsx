import { createContext, useState } from "react";

export const DayContext = createContext();

 export const DayProvider = ({children})=>{
       const now = new Date().getDay();
   let d = now-1;
  if(d<0 || d>4){
    d=0
  }
    const [day, setday] = useState(d);

    const contextValue={
        day,setday
    }
    return <DayContext.Provider value={contextValue}>
        {children}
    </DayContext.Provider>
}