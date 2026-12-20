import AdminDashboard from "@/components/AdminDashboard";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const store = readStore();
  return <AdminDashboard initialData={store} />;
}
