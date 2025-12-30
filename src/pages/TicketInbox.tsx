import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Search, Clock, MessageSquare, User, Calendar, Tag, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { TicketData } from "@/types/ticket.type"

/**
 * Mock ticket data for development
 */
const mockTickets: TicketData[] = [
  {
    id: "TKT-001",
    applicant: { name: "João Silva", email: "joao@example.com" },
    categories: ["Technical Support", "Bug"],
    title: "Login page not loading",
    description:
      "When I try to access the login page, it shows a white screen. I've tried clearing cache and using different browsers but the issue persists. This is blocking my work.",
    status: "open",
    assignedTo: { id: "1", name: "Maria Santos" },
    responseNumber: 3,
    createdAt: new Date("2024-01-10T10:30:00"),
    updatedAt: new Date("2024-01-12T15:20:00"),
  },
  {
    id: "TKT-002",
    applicant: { name: "Ana Paula", email: "ana.paula@example.com" },
    categories: ["Billing", "Account"],
    title: "Invoice payment not reflecting",
    description:
      "I made a payment for invoice #12345 three days ago, but it still shows as unpaid in my account. Can you please check the status?",
    status: "in_progress",
    assignedTo: { id: "2", name: "Pedro Costa" },
    responseNumber: 5,
    createdAt: new Date("2024-01-09T14:20:00"),
    updatedAt: new Date("2024-01-12T11:30:00"),
  },
  {
    id: "TKT-003",
    applicant: { name: "Carlos Mendes", email: "carlos.m@example.com" },
    categories: ["Feature Request"],
    title: "Export data to CSV feature",
    description:
      "It would be very helpful to have an option to export customer data to CSV format for reporting purposes.",
    status: "open",
    assignedTo: { id: "1", name: "Maria Santos" },
    responseNumber: 1,
    createdAt: new Date("2024-01-11T09:15:00"),
    updatedAt: new Date("2024-01-11T16:45:00"),
  },
  {
    id: "TKT-004",
    applicant: { name: "Beatriz Lima", email: "beatriz@example.com" },
    categories: ["Technical Support"],
    title: "Unable to upload product images",
    description:
      "When I try to upload images for products, I get an error message saying 'File too large', but the images are only 500KB each.",
    status: "closed",
    assignedTo: { id: "3", name: "Lucas Oliveira" },
    responseNumber: 7,
    createdAt: new Date("2024-01-05T11:00:00"),
    updatedAt: new Date("2024-01-08T14:30:00"),
  },
  {
    id: "TKT-005",
    applicant: { name: "Rafael Santos", email: "rafael.s@example.com" },
    categories: ["General Inquiry"],
    title: "How to add team members?",
    description:
      "I need to add 3 new team members to my account. What is the process and are there any additional charges?",
    status: "in_progress",
    assignedTo: { id: "2", name: "Pedro Costa" },
    responseNumber: 2,
    createdAt: new Date("2024-01-11T16:30:00"),
    updatedAt: new Date("2024-01-12T09:15:00"),
  },
]

/**
 * Get status badge styling based on ticket status
 */
const getStatusBadgeVariant = (status: TicketData["status"]) => {
  switch (status) {
    case "open":
      return "bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-sm shadow-primary-500/20 hover:shadow-md hover:shadow-primary-500/30 border-0"
    case "in_progress":
      return "bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-sm shadow-amber-500/20 hover:shadow-md hover:shadow-amber-500/30 border-0"
    case "closed":
      return "bg-gradient-to-br from-muted to-muted-foreground/20 text-foreground shadow-sm shadow-muted/20 hover:shadow-md hover:shadow-muted/30 border-0"
    default:
      return "default"
  }
}

/**
 * Get status indicator color
 */
const getStatusIndicatorColor = (status: TicketData["status"]) => {
  switch (status) {
    case "open":
      return "bg-primary-500"
    case "in_progress":
      return "bg-amber-500"
    case "closed":
      return "bg-muted-foreground"
    default:
      return "bg-muted-foreground"
  }
}

/**
 * Get status label for display
 */
const getStatusLabel = (status: TicketData["status"]) => {
  switch (status) {
    case "open":
      return "Open"
    case "in_progress":
      return "In Progress"
    case "closed":
      return "Closed"
    default:
      return status
  }
}

/**
 * Format date for display with relative time
 */
const formatDate = (date: Date) => {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return `${minutes}m ago`
    }
    return `${hours}h ago`
  } else if (days === 1) {
    return "Yesterday"
  } else if (days < 7) {
    return `${days}d ago`
  } else {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }
}

/**
 * Get initials from name for avatar fallback
 */
const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Get avatar gradient colors based on name
 */
const getAvatarGradient = (name: string) => {
  const gradients = [
    "from-violet-500 to-purple-600",
    "from-blue-500 to-cyan-600",
    "from-emerald-500 to-teal-600",
    "from-amber-500 to-orange-600",
    "from-rose-500 to-pink-600",
    "from-indigo-500 to-blue-600",
  ]
  const index = name.charCodeAt(0) % gradients.length
  return gradients[index]
}

/**
 * Ticket Inbox View - Modern and elegant ticket management interface
 *
 * Features:
 * ✅ Framer Motion animations for smooth transitions
 * ✅ Full accessibility with ARIA labels and keyboard navigation
 * ✅ Responsive design with mobile-first approach
 * ✅ Professional microinteractions and hover states
 * ✅ Optimized performance with useMemo
 * ✅ Clean, efficient UI with proper visual hierarchy
 */
export default function TicketInboxPage() {
  const [selectedTicket, setSelectedTicket] = useState<TicketData | null>(mockTickets[0])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<"all" | "open" | "in_progress" | "closed">("all")

  // Memoized filtered tickets for performance
  const filteredTickets = useMemo(() => {
    return mockTickets.filter((ticket) => {
      const matchesFilter = activeFilter === "all" || ticket.status === activeFilter
      const matchesSearch =
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.applicant.name.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesFilter && matchesSearch
    })
  }, [searchQuery, activeFilter])

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-border bg-card/80 backdrop-blur-xl px-4 sm:px-6 py-4 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-br from-primary-700 to-primary-500 dark:from-primary-400 dark:to-primary-200 bg-clip-text text-transparent">
              Ticket Inbox
            </h1>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" aria-hidden="true"></span>
              Manage and respond to customer tickets
            </p>
          </div>
          <Badge variant="outline" className="px-2.5 py-1 text-xs font-medium" aria-live="polite">
            {filteredTickets.length} Tickets
          </Badge>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Left Sidebar - Ticket List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="w-full lg:w-[380px] border-b lg:border-r lg:border-b-0 border-border bg-card/50 backdrop-blur-sm flex flex-col"
          role="navigation"
          aria-label="Ticket list"
        >
          {/* Search Bar */}
          <div className="p-3 sm:p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" aria-hidden="true" />
              <Input
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-sm bg-background border-border shadow-sm focus:ring-2 focus:ring-ring/20 transition-all"
                aria-label="Search tickets"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="px-3 sm:px-4 py-3 border-b border-border">
            <Tabs value={activeFilter} onValueChange={(v) => setActiveFilter(v as typeof activeFilter)}>
              <TabsList className="grid w-full grid-cols-4 bg-muted p-0.5 h-auto" role="tablist" aria-label="Filter tickets by status">
                <TabsTrigger
                  value="all"
                  className="text-xs font-medium data-[state=active]:bg-card data-[state=active]:shadow-sm py-1.5 transition-all"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="open"
                  className="text-xs font-medium data-[state=active]:bg-card data-[state=active]:shadow-sm py-1.5 transition-all"
                >
                  Open
                </TabsTrigger>
                <TabsTrigger
                  value="in_progress"
                  className="text-xs font-medium data-[state=active]:bg-card data-[state=active]:shadow-sm py-1.5 transition-all"
                >
                  Progress
                </TabsTrigger>
                <TabsTrigger
                  value="closed"
                  className="text-xs font-medium data-[state=active]:bg-card data-[state=active]:shadow-sm py-1.5 transition-all"
                >
                  Closed
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Ticket List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {filteredTickets.length === 0 ? (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center justify-center h-full text-center p-6"
                  role="status"
                  aria-live="polite"
                >
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center mb-3">
                    <Search className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-foreground mb-1">No tickets found</p>
                  <p className="text-xs text-muted-foreground">Try adjusting your search or filters</p>
                </motion.div>
              ) : (
                <div className="p-2 space-y-1.5">
                  {filteredTickets.map((ticket, index) => (
                    <motion.button
                      key={ticket.id}
                      type="button"
                      onClick={() => setSelectedTicket(ticket)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`w-full text-left p-3 rounded-lg transition-all duration-200 group ${
                        selectedTicket?.id === ticket.id
                          ? "bg-gradient-to-br from-accent to-accent/50 shadow-md shadow-primary-500/10 border border-primary-200 dark:border-primary-800"
                          : "bg-card hover:bg-muted border border-transparent hover:border-border hover:shadow-md"
                      }`}
                      aria-label={`${ticket.title} - ${ticket.status} - ${ticket.responseNumber} responses`}
                      aria-current={selectedTicket?.id === ticket.id ? "true" : undefined}
                    >
                      <div className="flex items-start gap-2.5">
                        {/* Avatar with Status Indicator */}
                        <div className="relative flex-shrink-0">
                          <div
                            className={`absolute -left-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ${getStatusIndicatorColor(ticket.status)} ring-2 ring-card`}
                            aria-label={`Status: ${getStatusLabel(ticket.status)}`}
                          ></div>
                          <Avatar
                            className={`h-9 w-9 ring-2 ring-card shadow-sm bg-gradient-to-br ${getAvatarGradient(ticket.applicant.name)}`}
                          >
                            <AvatarFallback className="bg-transparent text-white text-xs font-semibold">
                              {getInitials(ticket.applicant.name)}
                            </AvatarFallback>
                          </Avatar>
                        </div>

                        {/* Ticket Preview */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-foreground truncate">
                              {ticket.applicant.name}
                            </span>
                            <span className="text-[10px] font-medium text-muted-foreground flex-shrink-0 ml-2">
                              {formatDate(ticket.updatedAt)}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-foreground mb-1 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {ticket.title}
                          </h3>

                          <p className="text-xs text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
                            {ticket.description}
                          </p>

                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Badge
                              className={`text-[10px] font-medium px-2 py-0.5 ${getStatusBadgeVariant(ticket.status)} transition-all duration-200`}
                            >
                              {getStatusLabel(ticket.status)}
                            </Badge>
                            <div className="flex items-center gap-1 text-[10px] font-medium text-foreground bg-muted px-2 py-0.5 rounded-md">
                              <MessageSquare className="h-3 w-3" aria-hidden="true" />
                              <span>{ticket.responseNumber}</span>
                            </div>
                          </div>
                        </div>

                        {/* Chevron indicator */}
                        <ChevronRight
                          className={`h-4 w-4 text-muted-foreground transition-all duration-200 flex-shrink-0 ${
                            selectedTicket?.id === ticket.id
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right Panel - Ticket Details */}
        <div className="flex-1 overflow-y-auto custom-scrollbar" role="main" aria-label="Ticket details">
          <AnimatePresence mode="wait">
            {selectedTicket ? (
              <motion.div
                key={selectedTicket.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto p-4 sm:p-6"
              >
                {/* Ticket Header Card */}
                <Card className="mb-4 overflow-hidden border border-border shadow-lg bg-gradient-to-br from-card to-muted/10">
                  <div className="h-1 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700" aria-hidden="true"></div>
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar
                          className={`h-12 w-12 ring-2 ring-card shadow-md bg-gradient-to-br ${getAvatarGradient(selectedTicket.applicant.name)}`}
                        >
                          <AvatarFallback className="bg-transparent text-white text-sm font-bold">
                            {getInitials(selectedTicket.applicant.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h2 className="text-base font-bold text-foreground mb-0.5">{selectedTicket.applicant.name}</h2>
                          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                            <span className="inline-flex h-1 w-1 rounded-full bg-primary-500" aria-hidden="true"></span>
                            {selectedTicket.applicant.email}
                          </p>
                        </div>
                      </div>
                      <Badge
                        className={`${getStatusBadgeVariant(selectedTicket.status)} text-xs px-3 py-1 font-semibold`}
                      >
                        {getStatusLabel(selectedTicket.status)}
                      </Badge>
                    </div>

                    <h1 className="text-lg sm:text-xl font-bold text-foreground mb-3 leading-snug text-balance">
                      {selectedTicket.title}
                    </h1>

                    <div className="flex items-center gap-2 sm:gap-4 text-xs mb-3 flex-wrap">
                      <div className="flex items-center gap-1.5 text-muted-foreground bg-muted px-2.5 py-1.5 rounded-md">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="font-medium">Created {formatDate(selectedTicket.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground bg-muted px-2.5 py-1.5 rounded-md">
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="font-medium">{selectedTicket.responseNumber} responses</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {selectedTicket.categories.map((category) => (
                        <motion.div
                          key={category}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Badge
                            variant="outline"
                            className="px-2.5 py-1 text-[10px] font-medium bg-card border-border hover:bg-muted transition-colors"
                          >
                            <Tag className="h-2.5 w-2.5 mr-1" aria-hidden="true" />
                            {category}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>

                    <Separator className="my-4" />

                    <div className="p-4 bg-muted/50 rounded-lg border border-border">
                      <p className="text-foreground leading-relaxed text-sm">{selectedTicket.description}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Ticket Information Card */}
                <Card className="overflow-hidden border border-border shadow-lg bg-card">
                  <CardContent className="p-4 sm:p-5">
                    <h3 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                      <div className="h-6 w-0.5 bg-gradient-to-b from-primary-500 to-primary-700 rounded-full" aria-hidden="true"></div>
                      Ticket Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 bg-muted/50 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="h-6 w-6 rounded-md bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <Tag className="h-3 w-3 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                          </div>
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                            Ticket ID
                          </p>
                        </div>
                        <p className="text-sm font-bold text-foreground ml-8">{selectedTicket.id}</p>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 bg-muted/50 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="h-6 w-6 rounded-md bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <User className="h-3 w-3 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                          </div>
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                            Assigned To
                          </p>
                        </div>
                        <p className="text-sm font-bold text-foreground ml-8">{selectedTicket.assignedTo.name}</p>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 bg-muted/50 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="h-6 w-6 rounded-md bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <Calendar className="h-3 w-3 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                          </div>
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                            Created Date
                          </p>
                        </div>
                        <p className="text-sm font-bold text-foreground ml-8">
                          {selectedTicket.createdAt.toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 bg-muted/50 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="h-6 w-6 rounded-md bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                            <Clock className="h-3 w-3 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                          </div>
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                            Last Updated
                          </p>
                        </div>
                        <p className="text-sm font-bold text-foreground ml-8">
                          {selectedTicket.updatedAt.toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </motion.div>
                    </div>

                    <Separator className="my-4" />

                    <div className="flex gap-2 flex-wrap">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          type="button"
                          size="sm"
                          className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-200 font-semibold"
                          aria-label="Reply to ticket"
                        >
                          <MessageSquare className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                          Reply
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="border border-border hover:bg-muted font-semibold transition-all duration-200 hover:shadow-md bg-transparent"
                          aria-label="Assign ticket"
                        >
                          <User className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                          Assign
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="border border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950/30 font-semibold transition-all duration-200 hover:shadow-md bg-transparent"
                          aria-label="Close ticket"
                        >
                          Close Ticket
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="no-selection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center h-full"
              >
                <div className="text-center">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center mx-auto mb-4 shadow-md">
                    <MessageSquare className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground mb-2">No ticket selected</h2>
                  <p className="text-sm text-muted-foreground">Select a ticket from the list to view details</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--muted) / 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--muted-foreground) / 0.3);
        }
      `}</style>
    </div>
  )
}
