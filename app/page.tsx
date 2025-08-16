import { Button } from "@/components/ui/button";

export default function Home() {
  return (
<>
<div className="container w-full h-screen">
  {/* Application Start Page */}

      <div className="flex w-full h-full flex-col justify-center items-center gap-10">

        {/* Title */}
        <div className="w-full  flex items-center justify-center">
          <h2 className="text-2xl">Welcome to Grocery Splitter</h2>
        </div>

        {/* Authorization Buttons */}
          <div className="flex flex-row gap-4 justify-center items-center">
            <Button type="submit">Login</Button>
            <Button>Sign Up</Button>
          </div>
      </div>
</div>

</>    
  );
}
