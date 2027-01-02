import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { GetStarted } from "@/components/get-started"
import { Evidence } from "@/components/evidence"
import { HowItWorks } from "@/components/how-it-works"
import { Features } from "@/components/features"
import { Benchmark } from "@/components/benchmark"
import { Research } from "@/components/research"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <GetStarted />
      <Evidence />
      <HowItWorks />
      <Features />
      <Benchmark />
      <Research />
      <Footer />
    </main>
  )
}
