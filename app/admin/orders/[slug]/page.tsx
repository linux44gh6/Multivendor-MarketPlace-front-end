"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/utils"
import { OrderActions } from "@/components/admin/order-actions"

// Example order data
const ORDER = {
  id: "12345",
  date: "2023-05-15 14:30",
  customer: {
    name: "Maria Silva",
    email: "maria@example.com",
    phone: "+1 234 567 890",
    address: "123 Main Street, City, Country",
  },
  payment: "Credit Card",
  status: "Delivered",
  statusColor: "green",
  items: [
    { id: "p1", name: "Product One", quantity: 2, price: 150, image: "/placeholder.svg" },
    { id: "p2", name: "Product Two", quantity: 1, price: 159.9, image: "/placeholder.svg" },
  ],
  shippingCost: 15,
}

export default function OrderDetailsPage() {
  const [orderStatus, setOrderStatus] = useState(ORDER.status)

  const subtotal = ORDER.items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const total = subtotal + ORDER.shippingCost

  return (
    <div className="space-y-6 p-8">
      {/* Back Button */}
      <Link href="/admin/orders">
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Orders
        </Button>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <h2 className="text-2xl font-bold">Order #{ORDER.id}</h2>
        <Badge
          variant="outline"
          className={`bg-${ORDER.statusColor}-50 text-${ORDER.statusColor}-700 border-${ORDER.statusColor}-200`}
        >
          {orderStatus}
        </Badge>
      </div>

      {/* Customer & Payment Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-4 border rounded-md">
          <h3 className="font-semibold mb-2">Customer Info</h3>
          <p><strong>Name:</strong> {ORDER.customer.name}</p>
          <p><strong>Email:</strong> {ORDER.customer.email}</p>
          <p><strong>Phone:</strong> {ORDER.customer.phone}</p>
          <p><strong>Address:</strong> {ORDER.customer.address}</p>
        </div>

        <div className="p-4 border rounded-md">
          <h3 className="font-semibold mb-2">Payment & Shipping</h3>
          <p><strong>Payment Method:</strong> {ORDER.payment}</p>
          <p><strong>Order Date:</strong> {ORDER.date}</p>
          <p><strong>Shipping Cost:</strong> {formatCurrency(ORDER.shippingCost)}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ORDER.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="flex items-center gap-2">
                  <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                  {item.name}
                </TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{formatCurrency(item.price)}</TableCell>
                <TableCell>{formatCurrency(item.price * item.quantity)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Totals */}
      <div className="flex justify-end space-y-2 flex-col max-w-md mx-auto">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping:</span>
          <span>{formatCurrency(ORDER.shippingCost)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <OrderActions id={ORDER.id} />
      </div>
    </div>
  )
}
