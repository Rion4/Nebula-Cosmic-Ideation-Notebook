import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StarField } from "@/components/star-field"
import { Mail, CheckCircle } from "lucide-react"

export default function SignupSuccessPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <StarField />
      
      <Card className="relative z-10 w-full max-w-md border-border/50 bg-card/80 backdrop-blur-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-wider text-foreground">
            Account Created!
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Your cosmic journey is about to begin
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="flex items-center justify-center gap-2 rounded-md bg-muted/50 p-4">
            <Mail className="h-5 w-5 text-primary" />
            <p className="text-sm text-foreground">
              Check your email to verify your account
            </p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>After verifying your email, an admin will review your account.</p>
            <p>You will be notified once your account is approved.</p>
          </div>
          <Link href="/auth/login">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Return to Login
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
