import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router"
import { 
  Rocket, 
  Smartphone, 
  Download, 
  Code, 
  Zap, 
  Menu, 
  X, 
  Check, 
  ArrowRight,
  Play,
  Github,
  Twitter,
  MessageSquare,
  Cpu,
  Layers,
  Globe
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export function HomePage() {
  const [email, setEmail] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success("You've been added to the waitlist!")
    setEmail("")
    setIsSubmitting(false)
  }

  const navLinks = [
    { name: "How it Works", href: "#how-it-works" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20">
              <Rocket className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">Shipkraft</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-indigo-500"
              >
                {link.name}
              </a>
            ))}
            <Button 
              onClick={() => navigate("/build")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20"
            >
              Start Building
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-white/10 bg-background md:hidden"
            >
              <div className="space-y-1 px-4 pt-2 pb-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-muted hover:text-indigo-500"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="mt-4 px-3">
                  <Button 
                    onClick={() => navigate("/build")}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                  >
                    Start Building
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-4 pt-20 pb-32 sm:px-6 lg:px-8">
          {/* Background Gradients */}
          <div className="absolute top-0 -z-10 h-full w-full">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 blur-3xl opacity-20">
              <div className="h-[400px] w-[800px] bg-gradient-to-r from-indigo-500 to-purple-600" />
            </div>
          </div>

          <div className="mx-auto max-w-7xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="mb-6 border-indigo-500/30 bg-indigo-500/10 text-indigo-500 px-4 py-1">
                v1.0 is now live
              </Badge>
              <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl">
                From Idea to APK in <span className="text-indigo-600">15 Minutes</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
                Describe your app in plain English. We handle the React Native, Expo, and build pipeline. Download your production-ready .apk—no coding required.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button 
                  size="lg" 
                  onClick={() => navigate("/build")}
                  className="h-12 px-8 bg-indigo-600 hover:bg-indigo-700 text-white text-lg shadow-xl shadow-indigo-500/20"
                >
                  Try Free Demo <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                  <Play className="mr-2 h-5 w-5 fill-current" /> Watch How It Works
                </Button>
              </div>
              
              <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-indigo-500" /> No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-indigo-500" /> Works on any Android device
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-indigo-500" /> Export code anytime
                </div>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-20 relative mx-auto max-w-5xl"
            >
              <div className="relative rounded-2xl border border-white/10 bg-background/50 p-2 shadow-2xl backdrop-blur-sm">
                <div className="overflow-hidden rounded-xl border border-white/5 bg-muted/30">
                  <div className="flex items-center justify-between border-b border-white/5 bg-muted/50 px-4 py-2">
                    <div className="flex gap-1.5">
                      <div className="h-3 w-3 rounded-full bg-red-500/50" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                      <div className="h-3 w-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="text-xs font-medium text-muted-foreground">shipkraft.app/builder</div>
                    <div className="w-12" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:h-[500px]">
                    <div className="border-r border-white/5 p-6 text-left">
                      <div className="mb-4 text-sm font-semibold text-indigo-500 uppercase tracking-wider">Prompt</div>
                      <div className="rounded-lg bg-background p-4 border border-white/5 shadow-inner">
                        <p className="text-sm italic text-muted-foreground leading-relaxed">
                          "Build a fitness tracker app with a clean dark mode UI. Include a dashboard for daily steps, a workout timer, and a progress chart with purple accents."
                        </p>
                      </div>
                      <div className="mt-8 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                            <Code className="h-4 w-4 text-indigo-500" />
                          </div>
                          <div className="h-2 w-32 rounded bg-muted animate-pulse" />
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                            <Cpu className="h-4 w-4 text-indigo-500" />
                          </div>
                          <div className="h-2 w-48 rounded bg-muted animate-pulse" />
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                            <Layers className="h-4 w-4 text-indigo-500" />
                          </div>
                          <div className="h-2 w-40 rounded bg-muted animate-pulse" />
                        </div>
                      </div>
                    </div>
                    <div className="bg-zinc-900 flex items-center justify-center p-8 relative overflow-hidden">
                      {/* Phone Mockup */}
                      <div className="w-64 h-[400px] bg-black rounded-[3rem] border-[6px] border-zinc-800 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-800 rounded-b-2xl z-10" />
                        <div className="p-6 pt-10 space-y-6">
                           <div className="flex justify-between items-end">
                              <div className="space-y-1">
                                <div className="text-[10px] text-zinc-500 uppercase">Today</div>
                                <div className="text-lg font-bold text-white">Fitness Pro</div>
                              </div>
                              <div className="h-8 w-8 rounded-full bg-indigo-500" />
                           </div>
                           <div className="grid grid-cols-2 gap-3">
                              <div className="bg-zinc-800 rounded-xl p-3 space-y-2">
                                <div className="h-1.5 w-8 bg-zinc-700 rounded" />
                                <div className="text-lg font-bold text-white">8,432</div>
                                <div className="text-[8px] text-zinc-500">Steps</div>
                              </div>
                              <div className="bg-zinc-800 rounded-xl p-3 space-y-2">
                                <div className="h-1.5 w-8 bg-zinc-700 rounded" />
                                <div className="text-lg font-bold text-white">420</div>
                                <div className="text-[8px] text-zinc-500">Kcal</div>
                              </div>
                           </div>
                           <div className="bg-zinc-800 rounded-xl p-4 space-y-4">
                              <div className="flex justify-between items-center">
                                <div className="h-2 w-16 bg-zinc-700 rounded" />
                                <div className="h-2 w-8 bg-indigo-500 rounded" />
                              </div>
                              <div className="flex items-end gap-1 h-16">
                                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                  <div key={i} className="flex-1 bg-indigo-500/20 rounded-t-sm relative">
                                    <div className="absolute bottom-0 w-full bg-indigo-500 rounded-t-sm" style={{ height: `${h}%` }} />
                                  </div>
                                ))}
                              </div>
                           </div>
                        </div>
                      </div>
                      {/* Glow effect */}
                      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
              <p className="mt-4 text-lg text-muted-foreground">From zero to app in three simple steps.</p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Describe Your Vision",
                  description: "Enter a natural language prompt or upload a screenshot. Our AI understands your requirements instantly.",
                  icon: MessageSquare
                },
                {
                  step: "02",
                  title: "Preview & Refine",
                  description: "See your app live in our browser emulator. Tweak the code or prompt again for real-time updates.",
                  icon: Smartphone
                },
                {
                  step: "03",
                  title: "Download & Ship",
                  description: "One click to generate your production-ready APK. Download it or get the full source code for Expo.",
                  icon: Download
                }
              ].map((item, index) => (
                <div key={index} className="relative group">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-background border border-white/10 shadow-sm group-hover:border-indigo-500/50 transition-colors">
                    <item.icon className="h-7 w-7 text-indigo-500" />
                  </div>
                  <div className="absolute top-0 right-0 text-6xl font-black text-muted/20 -z-10">{item.step}</div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl text-center md:text-left">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to build mobile apps</h2>
                <p className="mt-4 text-lg text-muted-foreground">Powerful features that handle the heavy lifting while you focus on the idea.</p>
              </div>
              <Button variant="outline" className="hidden md:flex">View all features</Button>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "AI-Powered Generation",
                  description: "Advanced LLMs translate your natural language ideas into clean, performant React Native code.",
                  icon: Zap
                },
                {
                  title: "Live Preview",
                  description: "Interact with your app instantly in our cloud-based Expo emulator. No local setup required.",
                  icon: Smartphone
                },
                {
                  title: "One-Click APK Build",
                  description: "We handle the entire EAS build pipeline in the cloud. Get your .apk without touching Gradle.",
                  icon: Download
                },
                {
                  title: "Code Export",
                  description: "Download the full React Native/Expo project as a ZIP. Ownership is 100% yours.",
                  icon: Code
                },
                {
                  title: "Screenshot to App",
                  description: "Upload a UI mockup or a competitor's screenshot, and we'll recreate it as functional code.",
                  icon: Layers
                },
                {
                  title: "15-Minute Builds",
                  description: "From the first prompt to a physical device in record time. The fastest way to validate.",
                  icon: Rocket
                }
              ].map((feature, index) => (
                <Card key={index} className="border-white/10 bg-muted/20 hover:bg-muted/30 transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="mb-2 h-10 w-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                      <feature.icon className="h-5 w-5 text-indigo-500" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Preview Section */}
        <section className="py-24 relative overflow-hidden">
           <div className="absolute inset-0 bg-indigo-600/5 -z-10" />
           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl border border-indigo-500/20 bg-background overflow-hidden shadow-2xl">
                 <div className="grid grid-cols-1 lg:grid-cols-5">
                    <div className="lg:col-span-2 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
                       <h3 className="text-3xl font-bold mb-6">Build your next big idea today</h3>
                       <p className="text-muted-foreground mb-8">
                          Stop fighting with Android Studio and Gradle errors. Focus on your product while we handle the distribution.
                       </p>
                       <ul className="space-y-4 mb-10">
                          {[
                            "Instant React Native scaffolding",
                            "Automatic asset optimization",
                            "Cloud-based APK generation",
                            "Ready for Play Store"
                          ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                               <div className="h-5 w-5 rounded-full bg-indigo-500/20 flex items-center justify-center">
                                  <Check className="h-3 w-3 text-indigo-500" />
                               </div>
                               <span className="text-sm font-medium">{item}</span>
                            </li>
                          ))}
                       </ul>
                       <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6">
                          Start Building for Free
                       </Button>
                    </div>
                    <div className="lg:col-span-3 bg-zinc-900 p-8 sm:p-12 flex items-center justify-center">
                       <div className="w-full max-w-md aspect-[4/3] rounded-2xl bg-zinc-800 border border-zinc-700 shadow-inner p-4 relative flex flex-col">
                          <div className="flex items-center gap-2 mb-4">
                             <div className="h-3 w-3 rounded-full bg-red-500/50" />
                             <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                             <div className="h-3 w-3 rounded-full bg-green-500/50" />
                          </div>
                          <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4">
                             <div className="h-12 w-12 rounded-full bg-indigo-500/20 flex items-center justify-center animate-bounce">
                                <Rocket className="h-6 w-6 text-indigo-500" />
                             </div>
                             <div className="space-y-2">
                                <div className="text-white font-bold">Building APK...</div>
                                <div className="text-zinc-500 text-xs">Processing React Native assets</div>
                             </div>
                             <div className="w-48 h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: "0%" }}
                                  animate={{ width: "100%" }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                  className="h-full bg-indigo-500" 
                                />
                             </div>
                          </div>
                          <div className="mt-4 p-3 rounded-lg bg-zinc-900/50 border border-zinc-700/50">
                             <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                                <span>[INFO] EAS Build started...</span>
                                <span>12:45:02</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-muted-foreground">Start for free, scale as you build.</p>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Free Tier */}
              <Card className="border-white/10 bg-background flex flex-col">
                <CardHeader>
                  <CardTitle>Free</CardTitle>
                  <CardDescription>Perfect for exploring</CardDescription>
                  <div className="mt-4 text-4xl font-bold">$0<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-4 text-left">
                    <li className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-indigo-500" /> 1 APK build per month
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-indigo-500" /> Shipkraft watermark
                    </li>
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <X className="h-4 w-4" /> Priority build queue
                    </li>
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <X className="h-4 w-4" /> Full code export
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Get Started</Button>
                </CardFooter>
              </Card>

              {/* Maker Tier */}
              <Card className="border-indigo-500/50 bg-indigo-500/5 flex flex-col relative scale-105 shadow-xl shadow-indigo-500/10">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Most Popular
                </div>
                <CardHeader>
                  <CardTitle>Maker</CardTitle>
                  <CardDescription>For serious builders</CardDescription>
                  <div className="mt-4 text-4xl font-bold">$29<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-4 text-left">
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <Check className="h-4 w-4 text-indigo-500" /> 10 APK builds per month
                    </li>
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <Check className="h-4 w-4 text-indigo-500" /> No watermark
                    </li>
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <Check className="h-4 w-4 text-indigo-500" /> Priority build queue
                    </li>
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <Check className="h-4 w-4 text-indigo-500" /> Full code export (.zip)
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">Start Building</Button>
                </CardFooter>
              </Card>

              {/* Pro Tier */}
              <Card className="border-white/10 bg-background flex flex-col">
                <CardHeader>
                  <CardTitle>Pro</CardTitle>
                  <CardDescription>Scale your agency</CardDescription>
                  <div className="mt-4 text-4xl font-bold">$79<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-4 text-left">
                    <li className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-indigo-500" /> Unlimited builds
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-indigo-500" /> White-label APKs
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-indigo-500" /> API access
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-indigo-500" /> Dedicated support
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Contact Sales</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Waitlist Section */}
        <section className="py-24 bg-indigo-600">
           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Join the Waitlist</h2>
              <p className="mt-4 text-indigo-100 text-lg max-w-2xl mx-auto">
                Be first to turn your app ideas into reality. Early access members get 50% off for the first 6 months.
              </p>
              <form onSubmit={handleWaitlistSubmit} className="mt-10 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                 <Input 
                   type="email" 
                   placeholder="Enter your email" 
                   className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200 h-12 focus:ring-white" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   required
                 />
                 <Button 
                   type="submit" 
                   disabled={isSubmitting}
                   className="bg-white text-indigo-600 hover:bg-indigo-50 h-12 px-8 font-bold whitespace-nowrap"
                 >
                   {isSubmitting ? "Joining..." : "Join Waitlist"}
                 </Button>
              </form>
              <p className="mt-4 text-indigo-200 text-sm">Join 2,400+ people already on the list.</p>
           </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Do I need coding experience?</AccordionTrigger>
                <AccordionContent>
                  No! Shipkraft is designed for non-technical founders. You describe what you want in plain English, and our AI handles the React Native code and build pipeline.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>What kind of apps can I build?</AccordionTrigger>
                <AccordionContent>
                  You can build anything from simple landing pages and forms to complex SaaS mobile apps, fitness trackers, and e-commerce prototypes. If it can be built with React Native, Shipkraft can build it.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Can I edit the generated code?</AccordionTrigger>
                <AccordionContent>
                  Yes. You can tweak the code directly in our browser editor, or export the full source code as a ZIP file to work on it locally in VS Code.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>How long does a build take?</AccordionTrigger>
                <AccordionContent>
                  The AI generation takes about 30-60 seconds. A full production APK build usually takes 10-15 minutes using our cloud EAS pipeline.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>Is the APK production-ready?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. We generate optimized production builds that are ready to be installed on Android devices or uploaded to the Google Play Store.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Rocket className="h-5 w-5" />
                </div>
                <span className="text-lg font-bold">Shipkraft</span>
              </div>
              <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
                The world's fastest Vibe-to-APK platform. Turn your ideas into mobile apps without the headache of local setup.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-indigo-500">Features</a></li>
                <li><a href="#" className="hover:text-indigo-500">Pricing</a></li>
                <li><a href="#" className="hover:text-indigo-500">Showcase</a></li>
                <li><a href="#" className="hover:text-indigo-500">Updates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-indigo-500">FAQ</a></li>
                <li><a href="#" className="hover:text-indigo-500">Contact</a></li>
                <li><a href="#" className="hover:text-indigo-500">Privacy</a></li>
                <li><a href="#" className="hover:text-indigo-500">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
            <p className="text-xs text-muted-foreground">
              © 2026 Shipkraft. Built with ❤️ for indie hackers.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-indigo-500"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-indigo-500"><Github className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-indigo-500"><Globe className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
