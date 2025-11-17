"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { CalendarIcon, Download, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { OrderActions } from "@/components/admin/order-actions"
import { formatCurrency } from "@/lib/utils"

// Example data — Replace with real database data later
const ORDERS = [
  {
    id: "12345",
    date: "2023-05-15 14:30",
    customer: "Maria Silva",
    payment: "Credit Card",
    status: "Delivered",
    statusColor: "green",
    total: 459.9,
  },
  {
    id: "12346",
    date: "2023-05-16 09:15",
    customer: "João Santos",
    payment: "Pix",
    status: "Shipped",
    statusColor: "blue",
    total: 1250.5,
  },
  {
    id: "12347",
    date: "2023-05-16 16:45",
    customer: "Ana Oliveira",
    payment: "Bank Slip",
    status: "Awaiting Payment",
    statusColor: "yellow",
    total: 325.8,
  },
  {
    id: "12348",
    date: "2023-05-17 11:20",
    customer: "Carlos Mendes",
    payment: "Credit Card",
    status: "Processing",
    statusColor: "purple",
    total: 789.99,
  },
  {
    id: "12349",
    date: "2023-05-18 08:30",
    customer: "Fernanda Lima",
    payment: "Pix",
    status: "Payment Approved",
    statusColor: "green",
    total: 159.9,
  },
  {
    id: "12350",
    date: "2023-05-18 14:10",
    customer: "Roberto Alves",
    payment: "Credit Card",
    status: "Cancelled",
    statusColor: "red",
    total: 2499.9,
  },
]

const ITEMS_PER_PAGE = 5

export default function OrdersPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

  // FILTERING
  const filteredOrders = useMemo(() => {
    return ORDERS.filter((order) => {
      const searchMatch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase())

      const statusMatch = statusFilter === "All" || order.status === statusFilter

      return searchMatch && statusMatch
    })
  }, [search, statusFilter])

  // PAGINATION
  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE)
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Orders</h2>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="flex items-center gap-3">
        <Input
          placeholder="Search orders..."
          className="max-w-sm"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setCurrentPage(1)
          }}
        />

        {/* STATUS FILTER */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuLabel>Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {[
              "All",
              "Awaiting Payment",
              "Payment Approved",
              "Processing",
              "Shipped",
              "Delivered",
              "Cancelled",
            ].map((status) => (
              <DropdownMenuItem
                key={status}
                onClick={() => {
                  setStatusFilter(status)
                  setCurrentPage(1)
                }}
              >
                {status}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* DATE FILTER */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <CalendarIcon className="mr-2 h-4 w-4" />
              Date Range
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuLabel>Filter by date</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Today</DropdownMenuItem>
            <DropdownMenuItem>Last 7 days</DropdownMenuItem>
            <DropdownMenuItem>Last 30 days</DropdownMenuItem>
            <DropdownMenuItem>This month</DropdownMenuItem>
            <DropdownMenuItem>Last month</DropdownMenuItem>
            <DropdownMenuItem>Custom</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* ORDERS TABLE */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Payment Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">
                  <Link href={`/admin/orders/${order.id}`} className="text-primary hover:underline">
                    #{order.id}
                  </Link>
                </TableCell>

                <TableCell>{order.date}</TableCell>

                <TableCell>{order.customer}</TableCell>

                <TableCell>{order.payment}</TableCell>

                <TableCell>
                  <Badge
                    variant="outline"
                    className={`bg-${order.statusColor}-50 text-${order.statusColor}-700 border-${order.statusColor}-200`}
                  >
                    {order.status}
                  </Badge>
                </TableCell>

                <TableCell>{formatCurrency(order.total)}</TableCell>

                <TableCell className="text-right">
                  <OrderActions id={order.id} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 pt-4">
          <Button
            variant="outline"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Previous
          </Button>

          {Array.from({ length: totalPages }).map((_, index) => (
            <Button
              key={index}
              variant={currentPage === index + 1 ? "default" : "outline"}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </Button>
          ))}

          <Button
            variant="outline"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
