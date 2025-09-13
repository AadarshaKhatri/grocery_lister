import { Button } from "@/components/ui/button"
import GroceryTable from "../Layout/components/GroceryTable"
import LayoutWrapper from "../Layout/LayoutWrapper"


const Dashboard = () => {
  return (
    <LayoutWrapper>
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