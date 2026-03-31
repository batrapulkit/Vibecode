import { useState } from "react"
import { useAuthActions } from "@convex-dev/auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Rocket, Loader2 } from "lucide-react"
import { useNavigate } from "react-router"

export default function LoginPage() {
  const { signIn } = useAuthActions()
  const [step, setStep] = useState<"signIn" | "signUp">("signIn")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    const formData = new FormData(event.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      await signIn("password", { 
        email, 
        password, 
        flow: step 
      })
      toast.success(step === "signIn" ? "Welcome back!" : "Account created successfully!")
      navigate("/build")
    } catch (error) {
      console.error(error)
      const message = String(error)
      if (message.includes("InvalidAccountId") || message.includes("InvalidSecret")) {
        toast.error("Invalid email or password")
      } else if (message.includes("TooManyFailedAttempts")) {
        toast.error("Too many attempts, try again later")
      } else {
        toast.error("Authentication failed")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0b] p-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 blur-[120px] opacity-20 pointer-events-none">
        <div className="h-[400px] w-[600px] bg-indigo-600 rounded-full" />
      </div>
      <div className="absolute bottom-0 right-0 blur-[120px] opacity-10 pointer-events-none">
        <div className="h-[300px] w-[300px] bg-purple-600 rounded-full" />
      </div>

      <Card className="w-full max-w-md border-white/10 bg-zinc-900/50 backdrop-blur-xl text-white shadow-2xl">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
              <Rocket className="h-7 w-7" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            {step === "signIn" ? "Welcome to Shipkraft" : "Create your account"}
          </CardTitle>
          <CardDescription className="text-zinc-400">
            {step === "signIn" 
              ? "Enter your credentials to access the builder" 
              : "Start building your next big idea today"}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                required
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-zinc-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-zinc-500"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button 
              type="submit" 
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : (
                step === "signIn" ? "Sign In" : "Create Account"
              )}
            </Button>
            <div className="text-center text-sm">
              <button
                type="button"
                onClick={() => setStep(step === "signIn" ? "signUp" : "signIn")}
                className="text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                {step === "signIn" 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Sign in"}
              </button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
