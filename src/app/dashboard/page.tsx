import { getSession } from "@/lib/session";
import { getAllUsers } from "@/lib/data";
import { AdminView } from "@/components/dashboard/admin-view";
import { UserView } from "@/components/dashboard/user-view";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  if (session.role === 'Admin') {
    const allUsers = await getAllUsers();
    return <AdminView users={allUsers} adminId={session.id} />;
  }
  
  return <UserView user={session} />;
}
