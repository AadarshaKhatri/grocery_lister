import LogOutButton from "./LogOutButton"
import NavSlides from "./NavSlides"

const NavigationBar = () => {
  return (
      <div className="flex flex-row md:flex-row justify-between items-center w-full border-t-2 md:border-b-2 py-5">

          <div className="hidden md:flex">
            {/* Empty div for Alignment */}
            <h2>Symnbol over here </h2>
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