"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useNotifications } from "@/lib/notification-context"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { Bell, CheckCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "request_approved":
        return "✓"
      case "request_rejected":
        return "✗"
      case "request_pending":
        return "⏳"
      case "request_submitted":
        return "📝"
      default:
        return "•"
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "request_approved":
        return "border-green-200 bg-green-50"
      case "request_rejected":
        return "border-red-200 bg-red-50"
      case "request_pending":
        return "border-amber-200 bg-amber-50"
      case "request_submitted":
        return "border-blue-200 bg-blue-50"
      default:
        return ""
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "request_approved":
        return "default"
      case "request_rejected":
        return "destructive"
      case "request_pending":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
            <p className="text-muted-foreground">Gérez toutes vos notifications</p>
          </div>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline">
              <CheckCheck className="h-4 w-4 mr-2" />
              Tout marquer comme lu
            </Button>
          )}
        </div>

        {unreadCount > 0 && (
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Notifications non lues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Vous avez <span className="font-semibold text-foreground">{unreadCount}</span> notification
                {unreadCount > 1 ? "s" : ""} non lue{unreadCount > 1 ? "s" : ""}
              </p>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Bell className="h-16 w-16 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Aucune notification</h3>
                <p className="text-sm text-muted-foreground text-center max-w-sm">
                  Vous n'avez aucune notification pour le moment. Les nouvelles notifications apparaîtront ici.
                </p>
              </CardContent>
            </Card>
          ) : (
            notifications.map((notification) => (
              <Card
                key={notification.id}
                className={cn(
                  "transition-all hover:shadow-md cursor-pointer",
                  !notification.read && "border-l-4 border-l-primary",
                  getNotificationColor(notification.type),
                )}
                onClick={() => markAsRead(notification.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="text-2xl mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-base">{notification.title}</CardTitle>
                          {!notification.read && (
                            <Badge variant="default" className="h-5 px-1.5 text-xs">
                              Nouveau
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-sm">{notification.message}</CardDescription>
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(notification.createdAt), {
                            addSuffix: true,
                            locale: fr,
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={(e) => {
                            e.stopPropagation()
                            markAsRead(notification.id)
                          }}
                        >
                          <CheckCheck className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
