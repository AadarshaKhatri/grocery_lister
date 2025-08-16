import { Button } from "@/components/ui/button"

const NavigationBar = () => {
  return (
      <div className="flex flex-row md:flex-row justify-between items-center w-full border-b-2">

          <div className="flex">
            {/* Empty div for Alignment */}
            <h2>Symnbol over here </h2>
          </div>

            {/* Links */}
            <div className="flex flex-row gap-x-2 py-5">
              <Button variant={"link"}>Key 1 </Button>
              <Button variant={"link"}>key 2 </Button>
              <Button variant={"link"}>key 3</Button>
            </div>

            {/* Log Out */}
            <div className="flex-row ">
              <h4>Log Out Sybmbol</h4>
            </div>
        </div>
  )
}

export default NavigationBar