import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HelpCircle } from "lucide-react"

export function HelpdeskPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Helpdesk</h1>
        <p className="text-muted-foreground">Support tickets and assistance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Coming Soon
          </CardTitle>
          <CardDescription>
            Helpdesk features are under development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This page will allow you to manage support tickets and get assistance.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
