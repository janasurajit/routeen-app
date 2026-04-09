import React from 'react'
import CardData from './CardData'
import { useParams } from 'react-router-dom'

const Card = (props) => {
    const para =useParams();
 
    
    
  
    return (<div>

            {
                props.data[para.id].period.map((elem,idx)=>{
                    return <CardData elem={elem} key={idx}/>
                    
                })
            }
        
        
            
         </div>
    )
}

export default Card