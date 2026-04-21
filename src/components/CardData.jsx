import React from 'react'

const CardData = (props) => {

  
   
  return (
      <div> <div className=' relative text-white bg-blue-500 shadow-md shadow-blue m-3  p-2 rounded-2xl flex flex-row justify-between '>
                        <div className=' '>
                            <h2 className='font-semibold text-[17px] '>{props.elem.subject_name}</h2>
                            <h2 className='font-semibold text-[17px] mb-2'>{props.elem.bar}{props.elem.oppSubject}</h2>
                            <span className=''>{props.elem.subject_code} {props.elem.bar} {props.elem.oppCode}</span>
                            <h2 className=''>{props.elem.teacher_name}{props.elem.bar}{props.elem.oppTeacher}</h2>
                        </div>
                        <div className=' absolute bottom-2 right-2 '>Time:{props.elem.time}</div>
                    </div></div>
  )
  
}

export default CardData