import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="dark w-full flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-2xl md:max-w-4xl flex justify-center items-center">
        <LoginForm />
      </div>
    </div>
  )
}
