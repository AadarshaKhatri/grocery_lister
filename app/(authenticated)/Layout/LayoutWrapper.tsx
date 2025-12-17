import NavigationBar from "./components/NavigationBar"



const LayoutWrapper = ({children}: {children: React.ReactNode}) => {
  return (
    <section className=" w-full h-full">
      <div className="flex flex-col md:flex-col w-full justify-center items-center ">
        <div className=" fixed md:sticky bottom-0 md:top-0 backdrop-blur-2xl md:backdrop-blur-sm z-50 w-full px-10">
          <NavigationBar/>
        </div>
        {/* Navigation Bar */}

        {/* Children Components */}
        <div className="w-full mt-10 px-10">
          {children} 
        </div>
      </div>
    </section>
  )
}

export default LayoutWrapper