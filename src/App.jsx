import React, { useEffect } from 'react'
import Nav from './pages/Nav'
import Card from './components/Card'
import CardData from './components/CardData'
import { Route, Router, Routes } from 'react-router-dom'
import Mon from './pages/Mon'
import Home from './pages/Home'




const App = () => {
 const data =[{
  id:0,
  Date:"Mon",
  period:[{
  subject_name:"Distributed System",
  oppSubject:"Oparational Research",
  subject_code:"CSEUGPE21",
  oppCode:"CSEUGPE22",
  teacher_name:"Zafar Sarif",
  oppTeacher:"Tapas Bhadra",
  time:"12.00-01.00",
  bar:"/"
  },
{
    subject_name:"Professional Value and Ethics",
  oppSubject:"",
  subject_code:"MBAUGHU02",
  oppCode:"",
  teacher_name:"MBA Mam",
  oppTeacher:"",
  time:"01.40-03.40",
  bar:""
},
{
  subject_name:"Unknown",
  oppSubject:"",
  subject_code:"CSEUGPR04",
  oppCode:"",
  teacher_name:"Unknown",
  oppTeacher:"",
  time:"3.40-5.40",
  bar:""
}
]
 },
{ id:1,
  Date:"Tue",
  period:[{
  subject_name:"Cryptography and Network Security",
  oppSubject:"",
  subject_code:"CSEUGPC26",
  oppCode:"",
  teacher_name:"KLH Sir",
  oppTeacher:"",
  time:"11.00-01.00",
  bar:""
  },

{
  subject_name:"Unknown",
  oppSubject:"",
  subject_code:"CSEUGPR04",
  oppCode:"",
  teacher_name:"Unknown",
  oppTeacher:"",
  time:"1.40-5.40",
  bar:""
}
]
 },
{
  id:2,
  Date:"Wed",
  period:[
    {
      subject_name:"Unknown",
      oppSubject:"",
      subject_code:"CSEUGPR04",
      oppCode:"",
      teacher_name:"Unknown",
      oppTeacher:"",
      time:"10.00-01.00",
      bar:""
    },
{
    subject_name:"Professional Value and Ethics",
  oppSubject:"",
  subject_code:"MBAUGHU02",
  oppCode:"",
  teacher_name:"MBA Mam",
  oppTeacher:"",
  time:"1.40-2.40",
  bar:""
},
{
  subject_name:"Adhoc & Sensor Network",
  oppSubject:"Cloud Computing",
  subject_code:"CSEUGPE26",
  oppCode:"CSEUGPE27",
  teacher_name:"MA",
  oppTeacher:"Moumita mam",
  time:"2.40-3.40",
  bar:"/"

},
 {
      subject_name:"Unknown",
      oppSubject:"",
      subject_code:"CSEUGPR04",
      oppCode:"",
      teacher_name:"Unknown",
      oppTeacher:"",
      time:"3.40-5.40",
      bar:""
    }
]
 },

 {
  id:3,
  Date:"Thu",
  period:[
{
  subject_name:"Unknown",
  oppSubject:"",
  subject_code:"CSEUGPR04",
  oppCode:"",
  teacher_name:"Unknown",
  oppTeacher:"",
  time:"10.00-12.00",
  bar:""
},
{
  subject_name:"Cryptography and Network Security",
  oppSubject:"",
  subject_code:"CSEUGPC26",
  oppCode:"",
  teacher_name:"KLH Sir",
  oppTeacher:"",
  time:"12.00-01.00",
  bar:""
  },
  {
  subject_name:"Distributed System",
  oppSubject:"Oparational Research",
  subject_code:"CSEUGPE21",
  oppCode:"CSEUGPE22",
  teacher_name:"Zafar Sarif",
  oppTeacher:"Tapas Bhadra",
  time:"1.40-3.40",
  bar:"/"
  },
  {
  subject_name:"Adhoc & Sensor Network",
  oppSubject:"Cloud Computing",
  subject_code:"CSEUGPE26",
  oppCode:"CSEUGPE27",
  teacher_name:"MA",
  oppTeacher:"Moumita mam",
  time:"3.40-5.40",
  bar:"/"

}

]
 },

 {
  id:4,
  Date:"Fri",
  period:[{
  subject_name:"Tranning & Placement",
  oppSubject:"",
  subject_code:"",
  oppCode:"",
  teacher_name:"Unknown",
  oppTeacher:"",
  time:"10.00-12.30",
  bar:""
  },
{
  subject_name:"Unknown",
  oppSubject:"",
  subject_code:"CSEUGPR04",
  oppCode:"",
  teacher_name:"Unknown",
  oppTeacher:"",
  time:"2.00-5.00",
  bar:""
}
]
 }
]



  return (
    <div>
   
     
      <Routes> 
        <Route path='/' element={ <Home data={data}/>}> 
        <Route path="/:id" element={<Mon data={data}/>}/>


        </Route>
      
          
      </Routes>
   
      
    </div>
  )
}

export default App