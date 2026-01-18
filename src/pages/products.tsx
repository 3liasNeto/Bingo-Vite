import { useState } from "react"
import { motion } from "framer-motion"
import { Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    id: "20659207",
    description: "STD. NOZ # 07",
    model: "2045NOZ07",
    unit: "UND",
    reference: "20659207",
    active: true,
  },
  {
    id: "20659206",
    description: "STD. NOZ # 06",
    model: "2045NOZ06",
    unit: "UND",
    reference: "20659206",
    active: true,
  },
  {
    id: "236927",
    description: "HANDLE, PURPLE (NP), EFB-CP, IVM",
    model: "IVMEFBHANB",
    unit: "UND",
    reference: "236927",
    active: true,
  },
  {
    id: "236307",
    description: "RPK, HV-SOLENOID ASSY-AC-2",
    model: "RPKHVSOLA2",
    unit: "UND",
    reference: "236307",
    active: true,
  },
  {
    id: "236239",
    description: "G4 SOLENOID ASSEMBLY",
    model: "SOLASSG4",
    unit: "UND",
    reference: "236239",
    active: true,
  },
  {
    id: "231232",
    description: "PEB/PES-B NP HANDLE (1 1/2\" AND 2\")",
    model: "PEBNPHAN2",
    unit: "UND",
    reference: "231232",
    active: true,
  },
  {
    id: "231230",
    description: "PEB/PES-B NP HANDLE (1\")",
    model: "PEBNPHAN1",
    unit: "UND",
    reference: "231230",
    active: true,
  },
  {
    id: "209792",
    description: "DIAPHRAGM ASSY, 100 PGA",
    model: "DIAPH100PG",
    unit: "UND",
    reference: "209792",
    active: true,
  },
  {
    id: "209675",
    description: "DIAPHRAGM ASSY, 150 PGA",
    model: "DIAPH150PG",
    unit: "UND",
    reference: "209675",
    active: true,
  },
  {
    id: "209005",
    description: "DIAPHRAGM ASSY, 200 PGA",
    model: "DIAPH200PG",
    unit: "UND",
    reference: "209005",
    active: true,
  },
  {
    id: "208143",
    description: "DIA ASSY + BONNET ASSY 100PEB",
    model: "DIAS1PEPRS",
    unit: "UND",
    reference: "208143",
    active: true,
  },
]

export function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 15
  const totalPages = 58 // From the image

  const filteredProducts = products.filter(
    (product) =>
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.reference.includes(searchQuery)
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="text-muted-foreground">Registered Products Query</p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by Product ID, Description, Model, or Reference"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-11"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Product ID ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Description ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Model ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Unit ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Quantity per Box ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Multiple Quantity ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Reference ↕
                    </Button>
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm">
                    <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                      Active ↕
                    </Button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="border-b hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm">{product.id}</td>
                    <td className="py-3 px-4 text-sm">{product.description}</td>
                    <td className="py-3 px-4 text-sm">{product.model}</td>
                    <td className="py-3 px-4 text-sm">{product.unit}</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">{product.reference}</td>
                    <td className="py-3 px-4">
                      <Badge variant="success" className="text-xs">
                        Active
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t">
            <div className="text-sm text-muted-foreground">
              Total: 864 · {itemsPerPage}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>

              <div className="flex items-center gap-1">
                {[1, 2, 3, "...", totalPages].map((page, index) => (
                  <Button
                    key={index}
                    variant={page === currentPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => typeof page === "number" && setCurrentPage(page)}
                    disabled={page === "..."}
                    className="w-9"
                  >
                    {page}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
