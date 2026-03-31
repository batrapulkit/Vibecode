import { useState, useEffect } from "react"
import { useConvexAuth } from "convex/react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Rocket, 
  Smartphone, 
  Download, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  ArrowLeft,
  ChevronRight,
  Zap,
  Code,
  Layers,
  Cpu
} from "lucide-react"

import { cn } from "@/lib/utils"

export default function BuildPage() {
  const { isAuthenticated, isLoading } = useConvexAuth()
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState("")
  const [status, setStatus] = useState<"idle" | "generating" | "success">("idle")
  const [loadingStep, setLoadingStep] = useState(0)

  const loadingMessages = [
    "Generating UI components...",
    "Compiling React Native assets...",
    "Starting Expo Server...",
    "Optimizing bundle size...",
    "Readying emulator..."
  ]

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/login")
    }
  }, [isLoading, isAuthenticated, navigate])

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please describe your app first")
      return
    }

    setStatus("generating")
    setLoadingStep(0)

    // Cycle through loading messages
    const interval = setInterval(() => {
      setLoadingStep(prev => (prev + 1) % loadingMessages.length)
    }, 600)

    // Simulate generation process
    setTimeout(() => {
      clearInterval(interval)
      setStatus("success")
      toast.success("App generated successfully!")
    }, 3000)
  }

  const handleDownload = () => {
    toast.success("Downloading APK...", {
      description: "Your build will be ready in a few seconds."
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-indigo-500/30">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate("/")}
              className="text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
              <Rocket className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">Shipkraft Builder</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 font-medium">
               <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
               Connected to Cloud Engine
             </div>
             <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
               Dashboard
             </Button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Prompt Area */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-white/10 bg-zinc-900/50 backdrop-blur-xl text-white">
              <CardHeader>
                <div className="flex items-center gap-2 text-indigo-400 mb-2">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">AI App Builder</span>
                </div>
                <CardTitle className="text-2xl font-bold">Describe your vision</CardTitle>
                <CardDescription className="text-zinc-400">
                  Be specific about features, colors, and layout. Our AI will handle the rest.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder='e.g. "Build a fitness tracker app with a clean dark mode UI. Include a dashboard for daily steps, a workout timer, and a progress chart with purple accents."'
                  className="min-h-[200px] bg-zinc-800/50 border-white/10 text-white placeholder:text-zinc-500 focus:ring-indigo-500/50 resize-none"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={status === "generating"}
                />
                <Button 
                  onClick={handleGenerate}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 text-lg font-semibold shadow-xl shadow-indigo-500/20"
                  disabled={status === "generating"}
                >
                  {status === "generating" ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-5 w-5" />
                      Generate App
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest px-1">Pipeline Status</h3>
              <div className="space-y-3">
                {[
                  { icon: Code, label: "React Native Generation", status: status === "success" ? "complete" : status === "generating" ? "active" : "idle" },
                  { icon: Cpu, label: "Cloud Compilation", status: status === "success" ? "complete" : "idle" },
                  { icon: Layers, label: "Asset Optimization", status: status === "success" ? "complete" : "idle" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center",
                        item.status === "complete" ? "bg-green-500/10 text-green-500" : 
                        item.status === "active" ? "bg-indigo-500/10 text-indigo-500" : "bg-zinc-800 text-zinc-500"
                      )}>
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className={cn(
                        "text-sm font-medium",
                        item.status === "idle" ? "text-zinc-500" : "text-zinc-200"
                      )}>{item.label}</span>
                    </div>
                    {item.status === "complete" && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                    {item.status === "active" && <Loader2 className="h-4 w-4 text-indigo-500 animate-spin" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Emulator Preview */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[600px] relative">
            <div className="absolute inset-0 bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 z-20"
                >
                  <Button 
                    onClick={handleDownload}
                    className="bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-900/20 px-8 h-12 rounded-full font-bold"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download APK
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phone Mockup */}
            <div className="relative group">
              <div className="w-[300px] h-[600px] bg-black rounded-[3.5rem] border-[12px] border-zinc-800 shadow-2xl relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-zinc-800 rounded-b-3xl z-30" />
                
                {/* Screen Content */}
                <div className="absolute inset-0 bg-zinc-950 z-10 flex flex-col">
                  {status === "idle" && (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                      <div className="h-16 w-16 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center mb-2">
                        <Smartphone className="h-8 w-8 text-zinc-700" />
                      </div>
                      <h4 className="text-zinc-500 font-medium">No Preview Available</h4>
                      <p className="text-zinc-600 text-xs">Enter a prompt and click generate to see your app come to life.</p>
                    </div>
                  )}

                  {status === "generating" && (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
                      <div className="relative">
                        <div className="h-20 w-20 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                        <Rocket className="h-8 w-8 text-indigo-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-white font-bold animate-pulse">{loadingMessages[loadingStep]}</h4>
                        <div className="w-32 h-1 bg-zinc-800 rounded-full mx-auto overflow-hidden">
                          <motion.div 
                            className="h-full bg-indigo-500"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 3 }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {status === "success" && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1 flex flex-col"
                    >
                      {/* Generated App Mock UI */}
                      <div className="p-6 pt-12 space-y-6">
                        <div className="flex justify-between items-center">
                          <div className="space-y-1">
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Good Morning</div>
                            <div className="text-xl font-bold text-white">Fitness Tracker</div>
                          </div>
                          <div className="h-10 w-10 rounded-full bg-indigo-600 border-2 border-indigo-400/50" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-zinc-900 border border-white/5 rounded-2xl p-4 space-y-2">
                            <div className="text-xs text-zinc-500">Steps</div>
                            <div className="text-2xl font-black text-white">12,432</div>
                            <div className="text-[10px] text-green-500 font-bold">+12% vs yesterday</div>
                          </div>
                          <div className="bg-zinc-900 border border-white/5 rounded-2xl p-4 space-y-2">
                            <div className="text-xs text-zinc-500">Calories</div>
                            <div className="text-2xl font-black text-white">840</div>
                            <div className="text-[10px] text-indigo-500 font-bold">Goal: 1000</div>
                          </div>
                        </div>

                        <div className="bg-zinc-900 border border-white/5 rounded-2xl p-5 space-y-4">
                          <div className="flex justify-between items-center">
                            <div className="text-sm font-bold text-white">Activity Progress</div>
                            <div className="h-6 w-12 bg-indigo-500/10 rounded flex items-center justify-center">
                              <span className="text-[10px] font-bold text-indigo-500">WEEKLY</span>
                            </div>
                          </div>
                          <div className="flex items-end justify-between gap-2 h-24 pt-2">
                            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                              <div key={i} className="flex-1 bg-indigo-500/10 rounded-t-lg relative group/bar">
                                <motion.div 
                                  initial={{ height: 0 }}
                                  animate={{ height: `${h}%` }}
                                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                                  className="absolute bottom-0 w-full bg-indigo-600 rounded-t-lg group-hover/bar:bg-indigo-400 transition-colors" 
                                />
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                           <div className="text-sm font-bold text-white">Recent Workouts</div>
                           {[
                             { name: "Morning Run", time: "32 mins", color: "text-blue-400" },
                             { name: "Yoga Session", time: "15 mins", color: "text-purple-400" }
                           ].map((w, i) => (
                             <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
                               <div className="flex items-center gap-3">
                                 <div className="h-8 w-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                                   <Zap className={cn("h-4 w-4", w.color)} />
                                 </div>
                                 <div>
                                   <div className="text-xs font-bold text-white">{w.name}</div>
                                   <div className="text-[10px] text-zinc-500">{w.time}</div>
                                 </div>
                               </div>
                               <ChevronRight className="h-4 w-4 text-zinc-700" />
                             </div>
                           ))}
                        </div>
                      </div>

                      {/* Bottom Nav */}
                      <div className="mt-auto border-t border-white/5 bg-zinc-900/80 backdrop-blur-md p-4 flex justify-around items-center">
                        <div className="h-1.5 w-8 rounded-full bg-indigo-500" />
                        <div className="h-1.5 w-8 rounded-full bg-zinc-800" />
                        <div className="h-1.5 w-8 rounded-full bg-zinc-800" />
                        <div className="h-1.5 w-8 rounded-full bg-zinc-800" />
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Side Buttons */}
              <div className="absolute -right-3 top-32 w-1 h-12 bg-zinc-800 rounded-l-md" />
              <div className="absolute -right-3 top-48 w-1 h-16 bg-zinc-800 rounded-l-md" />
              <div className="absolute -left-3 top-40 w-1 h-10 bg-zinc-800 rounded-r-md" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
