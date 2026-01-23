"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { createBrowserClient } from "@/lib/supabase/client"
import { ArrowLeft, Check, X, Users, UserCheck, Clock, Loader2 } from "lucide-react"

interface UserProfile {
  id: string
  email: string
  full_name: string | null
  is_admin: boolean
  is_authorized: boolean
  created_at: string
}

interface AdminContentProps {
  initialUsers: UserProfile[]
}

const createClient = createBrowserClient; // Declare the variable before using it

export function AdminContent({ initialUsers }: AdminContentProps) {
  const [users, setUsers] = useState<UserProfile[]>(initialUsers)
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createBrowserClient()

  const pendingUsers = users.filter((u) => !u.is_authorized && !u.is_admin)
  const approvedUsers = users.filter((u) => u.is_authorized || u.is_admin)

  const handleApprove = async (userId: string) => {
    setLoadingId(userId)
    const { error } = await supabase
      .from("profiles")
      .update({ is_authorized: true })
      .eq("id", userId)

    if (!error) {
      setUsers(users.map((u) => (u.id === userId ? { ...u, is_authorized: true } : u)))
    }
    setLoadingId(null)
    router.refresh()
  }

  const handleRevoke = async (userId: string) => {
    setLoadingId(userId)
    const { error } = await supabase
      .from("profiles")
      .update({ is_authorized: false })
      .eq("id", userId)

    if (!error) {
      setUsers(users.map((u) => (u.id === userId ? { ...u, is_authorized: false } : u)))
    }
    setLoadingId(null)
    router.refresh()
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-4 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-wider text-foreground">
          Command Center
        </h1>
        <p className="text-muted-foreground">
          Manage crew members and authorize access
        </p>
      </header>

      {/* Stats */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 bg-card/80 backdrop-blur-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{users.length}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card/80 backdrop-blur-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{pendingUsers.length}</p>
              <p className="text-sm text-muted-foreground">Pending Approval</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card/80 backdrop-blur-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
              <UserCheck className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{approvedUsers.length}</p>
              <p className="text-sm text-muted-foreground">Approved Users</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Users */}
      <Card className="mb-8 border-border/50 bg-card/80 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Clock className="h-5 w-5 text-accent" />
            Pending Authorization
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Users waiting for access approval
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingUsers.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <p>No pending users at this time.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col gap-4 rounded-lg border border-border/30 bg-muted/30 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {user.full_name || "Unknown"}
                    </p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground">
                      Joined: {new Date(user.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleApprove(user.id)}
                      disabled={loadingId === user.id}
                      className="bg-green-600 text-white hover:bg-green-700"
                    >
                      {loadingId === user.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          Approve
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Approved Users */}
      <Card className="border-border/50 bg-card/80 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <UserCheck className="h-5 w-5 text-green-400" />
            Authorized Crew Members
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Users with active access
          </CardDescription>
        </CardHeader>
        <CardContent>
          {approvedUsers.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <p>No approved users yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {approvedUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col gap-4 rounded-lg border border-border/30 bg-muted/30 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">
                        {user.full_name || "Unknown"}
                      </p>
                      {user.is_admin && (
                        <Badge className="bg-primary/20 text-primary">Admin</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground">
                      Joined: {new Date(user.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  {!user.is_admin && (
                    <Button
                      variant="outline"
                      onClick={() => handleRevoke(user.id)}
                      disabled={loadingId === user.id}
                      className="border-destructive/50 bg-transparent text-destructive hover:bg-destructive/20"
                    >
                      {loadingId === user.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <X className="mr-2 h-4 w-4" />
                          Revoke Access
                        </>
                      )}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
