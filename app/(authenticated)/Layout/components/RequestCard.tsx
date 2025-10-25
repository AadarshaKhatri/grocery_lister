import { Button } from "@/components/ui/button"
import { Home, InitalActionState } from "@/lib/types"
import axios from "axios"
import { useActionState, useEffect, useState } from "react"
import { sendRequest } from "../../actions/home_action"
import { toast } from "sonner"
import { revalidatePath } from "next/cache"

const RequestCard = () => {
  const [request,setRequest] = useState<Home []|null>([])
  const [state,requestActionState] = useActionState(sendRequest,InitalActionState)
  useEffect(()=>{
    async function fetch_data(){
      const request = await (await axios.get("/api/getAllHouses")).data
       console.log("Invitation Data",request)
       if (!request.data || request.data.length === 0) {
        setRequest(null)
        return
      }
      setRequest(request.data)
      
    }
    fetch_data()
  },[])

    useEffect(() => {
    if (state?.success === false) toast.error(state?.error)
    if (state?.success === true) {
      toast.success(state?.message)
      
    }
  }, [state])
  return (
      <div>
        {
          request !== null ?
          request?.map((req,index)=>(
           <div key={index} className="w-full flex flex-col justify-center items-center gap-2">
              <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
                <div className="flex flex-col gap-2">
                  <p className="text-sm md:text-md sm:w-60 md:w-max">{req.name}</p>
                  <p className="ml-5 text-sm text-secondary flex m:w-60 md:w-max">Admin of the House : {req.admin?.name || "Unknown"}</p>
                </div>
                <form action={requestActionState}>
                  <input defaultValue={req.name} name="house_name" hidden/>
                  <input defaultValue={req.id} name="house_id" hidden />
                  <input defaultValue={req.admin_id} name="reciver_id" hidden />
                  <Button size="sm">Send Request</Button>
                </form>
              </div>
            </div>
          ))
          :
           <div className="w-full flex flex-col justify-center items-center gap-2">
              <div className="w-full border-b-2 flex justify-between items-center p-5 md:p-8">
                <div className="flex flex-col gap-2">
                  <p className="text-sm md:text-md sm:w-60 md:w-max">No Houses Available to Join! See request tab for invitation</p>
                </div>
              </div>
            </div>
        }
      </div>
    
  )
}

export default RequestCard