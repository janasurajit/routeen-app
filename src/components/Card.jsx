import React, { useContext, useEffect, useState } from 'react'
import CardData from './CardData'
import { useParams } from 'react-router-dom'
import { DayContext } from '../Day.context';

const Card = (props) => {
    const para =useParams();
    const {day,setday} = useContext(DayContext);
    const [id, setid] = useState(day)





   useEffect(()=>{
    
    setid(day)   
    
    
   },[day])
    return (<div>

            {
                props.data[id].period.map((elem,idx)=>{
                    return <CardData elem={elem} key={idx}/>
                    
                })
            }
        
        
            
         </div>
    )
}

export default Card