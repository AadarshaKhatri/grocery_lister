import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import React, { useState } from 'react'
import Bill from './Bill'

const RecieptSection = () => {
  const [display,setDisplay] = useState(false)
  return (
    <section className="w-full px-0 md:px-10 py-10">
        <Button onClick={()=>{
                      setDisplay(!display)
            }} variant={"link"}>{display ? "Hide Latest Receipt":"Show Latest Receipt"}</Button>
            {
              display === true ?
              (
              <div className='flex flex-col items-center justify-center  gap-2 md:gap-10'>
                <div className='w-full flex flex-row items-center justify-between '>

                  <div>
                    
                  </div>  

                  <div className='flex justify-center pb-2'>
                      <Button onClick={()=>{
                          window.print()
                        }} className="flex items-center gap-2 px-6 py-3 shadow-md rounded-xl">
                          <Download size={20} /> Download Receipt
                        </Button>
                  </div>

                </div>

                  <Bill/>
              </div>
              ):
              null
            }
      </section>
  )
}

export default RecieptSection