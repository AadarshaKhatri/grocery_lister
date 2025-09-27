import { Button } from "@/components/ui/button"
import GroceryTable from "../Layout/components/GroceryTable"
import LayoutWrapper from "../Layout/LayoutWrapper"
import { HouseIcon } from "lucide-react"


const Dashboard = () => {
  return (
    <LayoutWrapper>
      
      <div className="flex gap-2">
        <HouseIcon className="w-5 h-5"/>
        <p>88 MoonLight Avenue</p>
      </div>
      <div className="w-full">
        <h1 className="text-sm md:text-9xl py-20">Splitter UI</h1>

      </div>
      <div className="pb-10 flex flex-row justify-between items-center">
        <div>
          <h4>Groceries Table</h4>
        </div>
        <Button>Add Groceries</Button>
        
      </div>
      {/* Table Componenet*/}
      <div className="w-full">
        <GroceryTable/>
      </div>
    </LayoutWrapper>
  )
}

export default Dashboard