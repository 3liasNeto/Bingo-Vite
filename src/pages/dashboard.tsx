import { motion } from "framer-motion"
import {
  ShoppingCart,
  DollarSign,
  AlertCircle,
  TicketIcon,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

const stats = [
  {
    title: "Total de Pedidos",
    value: "1.247",
    change: "+12% vs. mês anterior",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    title: "Valor Bruto",
    value: "R$ 2.845.670,00",
    change: "+8,5% no período",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Pendências",
    value: "47",
    change: "-15% vs. semana anterior",
    trend: "down",
    icon: AlertCircle,
  },
  {
    title: "Tickets Abertos",
    value: "67",
    change: "+5% vs. semana anterior",
    trend: "up",
    icon: TicketIcon,
  },
]

const ordersByStatus = [
  { status: "Novo", count: 89, color: "bg-blue-500", percentage: 6.7 },
  { status: "Em análise", count: 156, color: "bg-orange-500", percentage: 11.8 },
  { status: "Aprovado", count: 234, color: "bg-green-500", percentage: 17.7 },
  { status: "Em produção", count: 412, color: "bg-purple-500", percentage: 31.2 },
  { status: "Expedido", count: 298, color: "bg-cyan-500", percentage: 22.5 },
  { status: "Entregue", count: 58, color: "bg-gray-500", percentage: 4.4 },
]

const recentOrders = [
  {
    id: "PED-2024-1892",
    customer: "Agro Norte Ltda",
    value: "R$ 45.890,00",
    status: "Em análise",
    date: "Hoje, 14:32",
  },
  {
    id: "PED-2024-1891",
    customer: "Fazenda São João",
    value: "R$ 12.450,00",
    status: "Aprovado",
    date: "Hoje, 11:15",
  },
  {
    id: "PED-2024-1890",
    customer: "Irrigamais S.A.",
    value: "R$ 78.320,00",
    status: "Em produção",
    date: "Ontem, 18:40",
  },
]

const topClients = [
  { name: "Agro Norte Ltda", orders: 234, value: "R$ 456.780,00", initials: "AN" },
  { name: "Fazenda São João", orders: 189, value: "R$ 389.450,00", initials: "FS" },
  { name: "Irrigamais S.A.", orders: 156, value: "R$ 312.890,00", initials: "IS" },
]

export function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do portal RainBird</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            📅 Últimos 30 dias
          </Button>
          <Button variant="default" size="sm">
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                    {stat.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Orders by Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle>Pedidos por Status</CardTitle>
              <CardDescription>Distribuição atual do funil de pedidos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Progress bar */}
                <div className="flex h-2 w-full overflow-hidden rounded-full">
                  {ordersByStatus.map((item) => (
                    <div
                      key={item.status}
                      className={item.color}
                      style={{ width: `${item.percentage}%` }}
                    />
                  ))}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-4">
                  {ordersByStatus.map((item) => (
                    <div key={item.status} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <div className="flex-1">
                        <div className="text-sm font-medium">{item.count}</div>
                        <div className="text-xs text-muted-foreground">{item.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Clients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Top Clientes</CardTitle>
              <CardDescription>Por valor no período</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topClients.map((client, index) => (
                  <div key={client.name}>
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium text-muted-foreground w-4">
                        {index + 1}.
                      </div>
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {client.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{client.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {client.orders} pedidos
                        </p>
                      </div>
                      <div className="text-sm font-medium">{client.value}</div>
                    </div>
                    {index < topClients.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pedidos Recentes</CardTitle>
                <CardDescription>Últimos pedidos cadastrados</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{order.id}</p>
                      <Badge
                        variant={
                          order.status === "Aprovado"
                            ? "success"
                            : order.status === "Em análise"
                            ? "warning"
                            : "default"
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.value}</p>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
