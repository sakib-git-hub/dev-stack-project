
import logo from '../../assets/react.svg'

import { RxCross1 } from "react-icons/rx";
const Aside = () => {
  return (
<div>
       <div className='container my-5 card-body card bg-base-100 w-auto mx-auto lg-mx-0 lg:w-96shadow-lg'>
      <h1>Your Stack</h1>
    <p className='text-gray-400'>2 Technology Selected</p>
   
  <div className='flex justify-between border border-gray-200 rounded-lg items-center p-3 shadow'>
     <div className='flex gap-3'>
    <img src={logo} alt="" />
    <div>    
    <h3>React</h3>
    <p className='text-xs text-gray-400'>frontend</p>
    </div>
   </div>

    <div>
    <RxCross1 />
    </div> 
  </div>
  <button className='p-3 rounded-lg shadow-lg border border-red-200 text-red-700 font-bold'>Remove All</button>
      </div>

</div>
  )
}

export default Aside