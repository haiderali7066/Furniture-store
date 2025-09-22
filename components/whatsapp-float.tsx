"use client"

import { Button } from "@/components/ui/button"
import {  MessageSquareText } from "lucide-react";

export function WhatsAppFloat() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "+923256036838" // Replace with actual WhatsApp number
    const message = "Hi! I am interested in your furniture collection. from projects"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 shadow-lg"
      size="icon"
    >
      <MessageSquareText className="h-6 w-6 text-white" />
    </Button>
  );
}
