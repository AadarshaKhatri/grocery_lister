"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@radix-ui/react-label"
import { useActionState, useEffect, useState } from "react"
import { createHome } from "../../actions/home"
import { InitalActionState } from "@/lib/types"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import axios from "axios"
import { DeleteIcon, RemoveFormatting, Trash2 } from "lucide-react"

interface UserType {
  name: string
  id: string
  role: string
  email: string
  in_house: boolean
}

const CreateHome = () => {
  const [state, createHomeAction] = useActionState(createHome, InitalActionState)
  const [members, setMembers] = useState<UserType[]>([])
  const [search, setSearch] = useState("")
  const [filteredMembers, setFilteredMembers] = useState<UserType[]>([])
  const [selectedMembers, setSelectedMembers] = useState<UserType[]>([])

  useEffect(() => {
    async function getUsers() {
      const users: UserType[] = await (await axios.get("/api/getAllusers")).data
      if (!users) return
      setMembers(users)
      setFilteredMembers(users)
    }
    getUsers()
  }, [])

  useEffect(() => {
    setFilteredMembers(
      members.filter(member =>
        member.name.toLowerCase().includes(search.toLowerCase())
      )
    )
  }, [search, members])

  useEffect(() => {
    if (state?.success === false) toast.error(state?.error)
    if (state?.success === true) toast.success("House created!")
  }, [state])

  function selectMember(member: UserType) {
    if (!selectedMembers.find(m => m.id === member.id)) {
      setSelectedMembers([...selectedMembers, member])
      setSearch("") // reset search input after selecting
    }
  }

  function removeMember(member: UserType) {
    setSelectedMembers(selectedMembers.filter(m => m.id !== member.id))
  }

  return (
    <section className="w-full container">
      <div className="w-full flex flex-row gap-2 justify-evenly items-center">
        <h4 className="text-sm pb-5 text-secondary">1. Register House</h4>
        <h4 className="text-sm pb-5 text-secondary">2. Send Invitation to members</h4>
        <h4 className="text-sm pb-5 text-secondary">3. Create</h4>
      </div>

      <form className="w-full" action={createHomeAction}>
        <div className="w-full flex flex-col md:flex-row justify-between items-start h-auto py-5 px-10">
          <div className="w-full flex flex-col justify-center gap-10">
            {/* House Name */}
            <div className="w-full flex flex-col justify-center items-start gap-y-3">
              <Label htmlFor="name" id="name" className="text-sm text-primary/30">
                Address
              </Label>
              <Input
                name="name"
                id="name"
                placeholder="Enter the name of the House"
              />
            </div>
            
            {/* Add Members */}
            <div className="w-full flex flex-col justify-center items-start gap-y-3 relative">
              <Label htmlFor="members" className="text-sm text-primary/30">
                Add Members
              </Label>
                {/* Selected members */}
              <div className="flex flex-wrap gap-2 py-2">
                {selectedMembers.map(member => (
                  <div
                    key={member.id}
                    className="flex items-center gap-2 bg-primary/30 text-primary px-3 py-1 rounded-full"
                  >
                    {member.name}
                    <button
                      type="button"
                      onClick={() => removeMember(member)}
                      className="text-red-500 font-bold cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                ))}
              </div>
              <Input
                id="members"
                placeholder="Search for members..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              
              {/* Dropdown */}
              {search && filteredMembers.length > 0 && (
                <ul className=" z-50 w-full max-h-60 overflow-y-auto border rounded bg-dark  shadow-lg">
                  {filteredMembers.map(member => (
                    <li
                      key={member.id}
                      className="p-2 hover:bg-primary/20 cursor-pointer flex flex-col justify-start items-start gap-y-2 border-b-2"
                      onClick={() => selectMember(member)}
                    >
                      <span className="font-medium">{member.name}</span>
                      <span className="text-xs text-muted-foreground ml-2">
                        {member.email}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

            

              {/* Hidden inputs for form submission */}
              {selectedMembers.map(member => (
                <Input
                  key={member.id}
                  type="hidden"
                  name="members"
                  value={member.id}
                />
              ))}
            </div>

            {/* Submit button */}
            <div className="mt-6">
              <Button type="submit" className="w-full md:w-auto">
                Create Home
              </Button>
            </div>
          </div>
        </div>
      </form>
    </section>
  )
}

export default CreateHome
