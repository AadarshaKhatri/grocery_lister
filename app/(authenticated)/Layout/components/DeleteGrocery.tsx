"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { deleteGrocery } from "../../actions/grocery_action"

interface DeleteGroceryProps{
  grocery_id: string
}

const DeleteGrocery : React.FC<DeleteGroceryProps> = ({grocery_id}) => {
  const [loading, setLoading] = useState(false)

const handleDelete = async () => {
  setLoading(true)
  try {
    const result = await deleteGrocery(grocery_id)
    
    // if (result && result.success === undefined) return

    if (result && result.success === false) {
      toast.error(result && result.error || "Failed to delete grocery")
    } else {
      toast.success(result.message || "Grocery deleted successfully!")
    }
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" disabled={loading}>
          <Trash2 className="text-red-700 hover:text-red-900" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. Do you really want to delete this grocery?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={loading}>
              Cancel
            </Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteGrocery
