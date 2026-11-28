import Logo from "../../assets/logo-text.png"
const Footer = () => {
  return (
<div className="container mx-auto pt-3 ">


   <div className="flex flex-col md:flex-row justify-between items-center mx-auto md:mx-0">

  <div>
    <img className="text-[#DB2777]" src={Logo} alt="" />
    <p>Curated tools technologies and resources for developers building <br /> modern software.</p>

    <div className="space-x-2 mt-3 font-bold"> 
      <button>GitHub</button>
          <button>Twitter</button>
          <button>Linkedin</button></div>
  </div>

  


<div className="flex flex-col md:flex-row justify-between my-5 space-x-5 text-center">

   <div>
        <h3 className=" font-semibold">PRODUCT</h3>
      <div className="flex md:flex-col mt-2 gap-3">
          <button>Home</button>
        <button>Technologies</button>
        <button>Projects</button>
      </div>
        </div>


    <div>
       <h3 className=" font-semibold"> COMPANY</h3>
    <div className="flex md:flex-col gap-3">
      <button>About</button>
<button>Contact</button>
<button>Careers</button>
    </div>
      </div>




 <div>
       <h3 className="md:ml-5 font-semibold"> LEGAL</h3>
      <div className="flex md:flex-col gap-3">
         <button>Privacy Policy</button>
       <button>Terms of Service</button>
      </div>
        </div>

</div>
  
    </div>



<div className="flex mt-5 justify-between">
  <p>2026 Dev Stack Allrights reserved.</p>
  <div className="space-x-5">
    <button>Privacy</button>
    <button>Terms</button>
  </div>
</div>
</div>
 
  
     
  )
}

export default Footer

  
     