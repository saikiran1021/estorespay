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

  if (session.role === 'Super Admin' || session.role === 'Admin') {
    const allUsers = await getAllUsers();
    
    // Super Admins see everyone. Regular Admins see everyone except other Admins and Super Admins.
    const visibleUsers = session.role === 'Super Admin'
      ? allUsers
      : allUsers.filter(user => user.role !== 'Admin' && user.role !== 'Super Admin');

    return <AdminView users={visibleUsers} currentUser={session} />;
  }
  
  return <UserView user={session} />;
}
