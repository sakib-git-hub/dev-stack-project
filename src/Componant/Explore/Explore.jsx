
import Aside from '../Aside/Aside';
import TechCard from '../TechCard/TechCard';
import Data from '../../../public/technologies.json'
function Explore() {
  return (
<>
<div className='container mx-auto'>

<div>
      <h1 className='text-3xl text-center lg:text-left lg:text-5xl font-bold'>Explore the <span className='text-pink-400'>Technologies</span></h1>
        <p className='text-gray-400 py-2 text-center lg:text-left'>Pick one technology per category to build your ideal stack.</p>
</div>


<div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-3 gap-3'>
<div className='col-span-3  lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
  {Data.map((tech) => (
<TechCard key={tech.id} name={tech.name}category={tech.category} rating={tech.rating} difficulty={tech.difficulty} badge={tech.badge} description={tech.description} icon={tech.icon} ></TechCard>

  ))}
  
</div>


<div className='col-span-1'>
  <Aside></Aside>
</div>

    </div>

</div>

</>

  )
}

export default Explore