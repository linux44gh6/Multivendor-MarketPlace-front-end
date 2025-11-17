"use client"

import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center border-t-4 border-teal-500">
        <CheckCircle className="mx-auto h-16 w-16 text-teal-500 mb-4" />

        <h1 className="text-3xl font-bold text-gray-800">Order Confirmed!</h1>
        <p className="text-gray-600 mt-3">
          Thank you for your purchase. Your order has been successfully placed!
        </p>

        <div className="bg-gray-100 p-4 rounded-xl mt-6 text-left">
          <h2 className="font-semibold text-gray-700 mb-2">What's Next?</h2>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li>• You will receive a confirmation email shortly.</li>
            <li>• A tracking code will be provided once your order ships.</li>
            <li>• If you have questions, our support team is here to help.</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col space-y-3">
          <Button asChild className="bg-teal-500 hover:bg-teal-600 text-white w-full py-6 text-lg rounded-xl shadow">
            <Link href="/">Return to Home</Link>
          </Button>

          {/* <Link href="/orders" className="text-teal-600 hover:underline text-sm">
            View my Orders
          </Link> */}
        </div>
      </div>
    </div>
  )
}
