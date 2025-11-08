import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"

interface UpdateGroceryProps{
  grocery_id: string
}


const UpdateGrocery : React.FC<UpdateGroceryProps> = ({grocery_id}) => {
  console.log(grocery_id)
  return (
    <section>
      <Button variant={"ghost"}><Edit/></Button>
    </section>
  )
}

export default UpdateGrocery