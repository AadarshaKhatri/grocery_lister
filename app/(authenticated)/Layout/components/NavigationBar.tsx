import { ShoppingBasket } from "lucide-react"
import LogOutButton from "./LogOutButton"
import NavSlides from "./NavSlides"
import Image from "next/image"

const NavigationBar = () => {
  return (
    <div className="flex justify-between items-center w-full md:border-b-2 h-20 px-5">
      
      {/* Logo */}
      <div className="w-20 h-20 hidden md:flex items-center justify-center p-1 rounded">
        <Image
          src="/trollio_white.png"
          alt="logo"
          width={80}   // controls visual size
          height={80}  // controls visual size
          className="object-contain cursor-not-allowed"
        />
      </div>

      {/* Links */}
      <div className="flex-1 ml-5">
        <NavSlides />
      </div>

      {/* Log Out */}
      <div className="hidden md:flex">
        <LogOutButton />
      </div> 
    </div>
  )
}

export default NavigationBar
