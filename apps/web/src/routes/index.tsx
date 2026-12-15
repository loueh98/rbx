import { createFileRoute } from "@tanstack/react-router"
import { LandingCard } from "@/components/landing-card"

export const Route = createFileRoute("/")({
  component: Home,
})

function Home() {
  return (
    <main className="h-screen flex items-center justify-center p-2">
      <LandingCard />
    </main>
  )
}
