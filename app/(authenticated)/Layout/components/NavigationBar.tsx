import { ShoppingBasket } from "lucide-react"
import LogOutButton from "./LogOutButton"
import NavSlides from "./NavSlides"

const NavigationBar = () => {
  return (
      <div className="flex flex-row md:flex-row justify-between items-center w-full border-t-2 md:border-b-2 py-5">

          <div className="hidden md:flex">
            {/* Empty div for Alignment */}
            <ShoppingBasket className="w-7 h-7 text-blue-600"/>
          </div>

            {/* Links */}
            <div className="w-full">
             <NavSlides/>
            </div>

            {/* Log Out */}
            <div className="hidden md:flex">
              <LogOutButton/>
            </div>
        </div>
  )
}

export default NavigationBar