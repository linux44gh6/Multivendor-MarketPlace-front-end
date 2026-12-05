"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSupportChat } from "@/components/support/support-chat-provider"
import type { Vendor } from "@/lib/types"

interface VendorChatButtonProps {
  vendor: Pick<Vendor, "id" | "name" | "slug">
}

export function VendorChatButton({ vendor }: VendorChatButtonProps) {
  const { openVendorChat } = useSupportChat()

  return (
    <Button
      type="button"
      onClick={() => openVendorChat(vendor)}
      className="bg-emerald-600 text-white hover:bg-emerald-700 gap-2 h-11 rounded-xl px-5"
    >
      <MessageCircle className="h-4 w-4" />
      Chat with {vendor.name}
    </Button>
  )
}
