import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export function PendingPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Pending</h1>
        <p className="text-muted-foreground">Review pending items requiring action</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Coming Soon
          </CardTitle>
          <CardDescription>
            Pending items management is under development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This page will display all pending orders, approvals, and actions.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
