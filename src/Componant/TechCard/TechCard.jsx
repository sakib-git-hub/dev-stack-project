
import { FaRegStar } from "react-icons/fa6";

function TechCard({id, name, category, description, badge, icon, rating, difficulty}) {


  return (
          <div className="shadow-lg mt-5 rounded-lg card bg-base-100">
  
    <div className='flex justify-between mx-5'>
<div>
  <img
      src={icon}
      className="rounded-xl" />
</div>
<div>
  <button className='btn text-blue-500 bg-blue-100 rounded-2xl'>{badge}</button>
</div>

    </div>
  
  <div className="card-body">
    <h2 className="text-xl font-bold">{name}</h2>
    <p>{description}</p>
    <div className='flex py-3 justify-between'>
      <p>{category}</p>
      <p>{difficulty}</p>
     <div className='flex items-center gap-1'>
      <FaRegStar className='text-yellow-500' /> <span className='text-md font-bold'>{rating}</span>
     </div>
    </div>
    <div className="card-actions">
      <button className="btn bg-black rounded-md text-white mx-auto px-10 lg:px-15">Add to Stock</button>
   
  </div>
</div> 

      </div>
  )
}

export default TechCard