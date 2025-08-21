import { RegisterForm } from "@/components/register-form"

const page = () => {
  return (
    <div className="dark w-full flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-2xl md:max-w-4xl flex justify-center items-center">
        <RegisterForm />
      </div>
    </div>
  )
}

export default page