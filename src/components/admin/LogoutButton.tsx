"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <button
      id="admin-logout-btn"
      onClick={handleLogout}
      className="text-sm text-[#8888aa] hover:text-white border border-[#2a2a40] hover:border-[#4a4a6a] px-4 py-2 rounded-lg transition-all"
    >
      Sign Out
    </button>
  );
}
