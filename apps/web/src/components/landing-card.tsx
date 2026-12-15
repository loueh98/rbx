import { AudioWaveformIcon } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import { APP_NAME } from "@rbx/core"
import { Button } from "@rbx/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@rbx/ui/components/card"
import { hc } from "@/lib/client"

export function LandingCard() {
  const health = useQuery({
    queryKey: ["health"],
    queryFn: async () => (await hc.health.$get()).json(),
  })
  return (
    <Card className="h-96 w-80">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AudioWaveformIcon />
          <span>{APP_NAME}</span>
        </CardTitle>
        <CardDescription>Music catalog</CardDescription>
      </CardHeader>
      <CardContent className="h-full w-full">
        <p>
          server:{" "}
          {health.isPending ? "…" : health.data?.ok ? "ok!" : "unreachable!"}
        </p>
        <Button
          variant="secondary"
          size="sm"
          className="-ms-2"
          onClick={() => health.refetch()}
        >
          Check again
        </Button>
      </CardContent>
    </Card>
  )
}
