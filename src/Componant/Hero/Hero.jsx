import Banner from '../../assets/banner-stack.png'
function Hero() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mx-auto container gap-3 lg:gap-2.5">
<div className='text-center md:text-left'>
<h1 className="text-3xl lg:text-5xl font-extrabold py-5">Build Your Ideal Development Stack</h1>
<p className='text-gray-500 text-xs md:text-sm'>Explore frontend, backend, database, and tooling options,<br/> compare them side by side, and put together the stack that fits your <br/>  next project.

</p>

<div className='flex mx-auto items-center justify-center lg:justify-start lg:mx-0 gap-3 pt-10'>
  <button className='btn bg-linear-to-l from-[#DB2898] to-orange-400 text-white lg:px-6 py-3 rounded-lg font-medium'>Explore Technologies</button>
  <button className='btn px-10 text-gray-600'>Learn More</button>
</div>

</div>


<div>
<img className='max-w-full' src={Banner}></img>

</div>

    </div>
  )
}

export default Hero