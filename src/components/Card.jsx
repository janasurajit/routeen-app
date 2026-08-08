import React, { useEffect, useState } from 'react'
import CardData from './CardData'
import { useParams } from 'react-router-dom'

const Card = (props) => {
    const para =useParams();
   const now = new Date().getDay();
   let day = now-1;
  if(day<0 || day>4){
    day=0
  }

   const [id, setid] = useState(day)

   function handleId(ids){
   setid(ids)
   }

   useEffect(()=>{
    if(para.id){
    handleId(para.id)    
    }
    
   },[para.id])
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