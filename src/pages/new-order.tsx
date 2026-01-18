import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Trash2, Upload, ChevronUp, ChevronDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface OrderItem {
  id: string
  productId: string
  description: string
  quantity: number
  priceList: number
  unitPrice: number
  total: number
  multiple: number
  closedBox: number
}

export function NewOrderPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([
    {
      id: "1",
      productId: "20659207 - STD. NOZ # 07 | 2045NOZ07",
      description: "STD. NOZ # 07",
      quantity: 10,
      priceList: 99999999.0,
      unitPrice: 46999999.9,
      total: 469999995.3,
      multiple: 10,
      closedBox: 10,
    },
  ])

  const addProduct = () => {
    const newItem: OrderItem = {
      id: String(orderItems.length + 1),
      productId: "",
      description: "",
      quantity: 0,
      priceList: 0,
      unitPrice: 0,
      total: 0,
      multiple: 0,
      closedBox: 0,
    }
    setOrderItems([...orderItems, newItem])
  }

  const removeProduct = (id: string) => {
    setOrderItems(orderItems.filter((item) => item.id !== id))
  }

  const totalOrder = orderItems.reduce((sum, item) => sum + item.total, 0)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">New Order</h1>
        </div>
      </div>

      {/* Order Form - First Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">New Order</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <div className="relative">
                <Input
                  id="company"
                  defaultValue="RAIN BIRD BRASIL"
                  className="pr-8"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <div className="relative">
                <Input
                  id="branch"
                  defaultValue="RAIN BIRD BRASIL"
                  className="pr-8"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="orderType">Order Type</Label>
              <div className="relative">
                <Input
                  id="orderType"
                  defaultValue="ORDER SALES"
                  className="pr-8"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customer">Customer</Label>
              <div className="relative">
                <Input
                  id="customer"
                  defaultValue="AGRICOLA DE SERVICIOS"
                  className="pr-8"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deliveryAddress">Delivery Address</Label>
              <div className="relative">
                <Input
                  id="deliveryAddress"
                  defaultValue="920463-01 - CULIACAN/SIN"
                  className="pr-8"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="purchaseOrder">Purchase Order</Label>
            <Input
              id="purchaseOrder"
              placeholder="Purchase Order"
              className="max-w-md"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">New Order</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import Order
              </Button>
              <Button variant="default" size="sm" onClick={addProduct}>
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-sm">Product</th>
                  <th className="text-center py-3 px-4 font-medium text-sm">Quantity</th>
                  <th className="text-right py-3 px-4 font-medium text-sm">Price List</th>
                  <th className="text-right py-3 px-4 font-medium text-sm">Unit Price</th>
                  <th className="text-right py-3 px-4 font-medium text-sm">Total</th>
                  <th className="text-center py-3 px-4 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b hover:bg-muted/30"
                  >
                    <td className="py-3 px-4">
                      <div className="space-y-1 max-w-md">
                        <Input
                          placeholder="Select product..."
                          defaultValue={item.productId}
                          className="text-sm"
                        />
                        <div className="flex gap-2 text-xs">
                          <Badge variant="secondary" className="text-xs">
                            📦 Multiple: {item.multiple}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            📦 Closed Box: {item.closedBox}
                          </Badge>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1">
                        <Button variant="outline" size="icon" className="h-8 w-8">
                          <ChevronUp className="h-4 w-4" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          className="w-20 text-center h-8"
                          readOnly
                        />
                        <Button variant="outline" size="icon" className="h-8 w-8">
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end">
                        <span className="text-sm">$</span>
                        <Input
                          value={item.priceList.toLocaleString("en-US", {
                            minimumFractionDigits: 1,
                          })}
                          className="w-32 text-right h-8 ml-1"
                          readOnly
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end">
                        <span className="text-sm">$</span>
                        <Input
                          value={item.unitPrice.toLocaleString("en-US", {
                            minimumFractionDigits: 1,
                          })}
                          className="w-32 text-right h-8 ml-1"
                          readOnly
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end">
                        <span className="text-sm font-medium">$</span>
                        <span className="ml-1 font-medium">
                          {item.total.toLocaleString("en-US", {
                            minimumFractionDigits: 1,
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => removeProduct(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="flex items-center justify-between p-6 border-t bg-card rounded-lg">
        <div className="text-3xl font-bold">
          {totalOrder.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
          })}
        </div>
        <Button size="lg" className="px-8">
          Next
        </Button>
      </div>
    </div>
  )
}
