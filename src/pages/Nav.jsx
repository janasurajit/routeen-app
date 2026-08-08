
import { useCallback, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom'
import { DayContext } from '../Day.context';



const Nav = () => {
 const {setday,day} = useContext(DayContext)



  return (

    <div

      className='flex flex-row gap-2 flex-wrap shadow-md shadow-gray-600 bg-gray-800 p-1.5 rounded-2xl mb-5 justify-evenly items-center  w-full mt-4'>
      <NavLink
        style={day == 0 ? { color: 'greenyellow' } : {}}
        className={` bg-blue-800 p-1.5 font-semibold text-lg  text-white rounded-md w-12 cursor-pointer active:scale-95`}
        onClick={()=>setday(0)}

      >Mon</NavLink>
      <NavLink
        style={day == 1 ? { color: 'greenyellow' } : {}} className='bg-blue-800 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
         onClick={()=>setday(1)}
      >Tue</NavLink>
      <NavLink
        style={day == 2 ? { color: 'greenyellow' } : {}} className='bg-blue-800 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
         onClick={()=>setday(2)}
      >Wed</NavLink>
      <NavLink
        style={day == 3 ? { color: 'greenyellow' } : {}} className='bg-blue-800 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
         onClick={()=>setday(3)}
      >Thu</NavLink>
      <NavLink
        style={day == 4 ? { color: 'greenyellow' } : {}} className='bg-blue-800 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
         onClick={()=>setday(4)}
      >Fri</NavLink>




    </div>
  )
}

export default Nav