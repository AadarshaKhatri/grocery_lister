import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import React from 'react';
import Bill from './Bill';
import SummarySection from './SummarySection';
// Only summary + balances

const ReceiptSection = () => {

  const handleDownload = () => {
    const printContents = document.getElementById('bill-printable')?.innerHTML;
    if (printContents) {
      const originalContents = document.body.innerHTML;
      document.body.innerHTML = printContents;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload(); // restore event listeners
    }
  };

  return (
    <section className="w-full px-0 md:px-10 py-10 flex flex-col gap-6">
      
      <div className='flex flex-col items-center justify-center'>
        <div className='w-full flex justify-center items-center gap-2'>

          <div className='w-full flex'>
              {/* Always visible summary and balances for members */}
              <h3 className='text-xs font-semibold md:text-md'>Details of the latest receipt</h3>
          </div>

          <div>
            <Button variant={"link"} onClick={handleDownload} className="flex items-center gap-2 px-6 py-3 shadow-md rounded-xl">
              <Download size={20} /> Download Latest Receipt
            </Button>
          </div>
        </div>

        <div className='w-full'>
          <SummarySection />  
        </div>
      </div>



      {/* Full Bill hidden for download only */}

      <div id="bill-printable" className="hidden">
        <Bill />
      </div>



    </section>
  );
};

export default ReceiptSection;
