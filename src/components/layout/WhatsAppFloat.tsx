"use client";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";

export default function WhatsAppFloat() {
  const path = usePathname();
  return (
    <a className="wa-float" href={whatsappLink(`Hello MUBNEXA, I am interested in your services (page: ${path}).`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <MessageCircle size={26} /><span>Chat with us</span>
    </a>
  );
}
