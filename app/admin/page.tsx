import type { Metadata } from "next";
import AdminProjects from "@/components/AdminProjects";

export const metadata: Metadata = {
  title: "Manage Projects | Gourav Malviya",
};

export default function AdminPage() {
  return <AdminProjects />;
}
