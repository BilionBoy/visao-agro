"use client"
import { AuthSelector } from "@/components/auth-selector"
import { useRouter } from "next/navigation"
import type { UserRole } from "@/lib/mockData"

export default function HomePage() {
  const router = useRouter()

  const handleSelectRole = (role: UserRole) => {
    // Redireciona para o dashboard apropriado
    if (role === "producer") {
      router.push("/producer")
    } else if (role === "supplier") {
      router.push("/supplier")
    } else if (role === "admin") {
      router.push("/admin")
    }
  }

  return <AuthSelector onSelectRole={handleSelectRole} />
}
