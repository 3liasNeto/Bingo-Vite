/**
 * Ticket data types for the ticketing system
 */

export type TicketStatus = "open" | "in_progress" | "closed"

export interface TicketApplicant {
  name: string
  email: string
}

export interface TicketAssignee {
  id: string
  name: string
}

export interface TicketData {
  id: string
  applicant: TicketApplicant
  categories: string[]
  title: string
  description: string
  status: TicketStatus
  assignedTo: TicketAssignee
  responseNumber: number
  createdAt: Date
  updatedAt: Date
}
