import { getSession } from "@/lib/session";
import { getAllUsers } from "@/lib/data";
import { AdminView } from "@/components/dashboard/admin-view";
import { UserView, UserRoleDashboard } from "@/components/dashboard/user-view";
import { CollegeDashboard } from "@/components/dashboard/college-dashboard";
import { EmployeeDashboard } from "@/components/dashboard/employee-dashboard";
import { redirect } from "next/navigation";
import type { Role } from "@/lib/definitions";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  const role: Role = session.role;

  switch (role) {
    case 'Super Admin':
    case 'Admin': {
      const allUsers = await getAllUsers();
      const visibleUsers = role === 'Super Admin'
        ? allUsers
        : allUsers.filter(user => user.role !== 'Admin' && user.role !== 'Super Admin');
      return <AdminView users={visibleUsers} currentUser={session} />;
    }
    case 'Employee':
      return <EmployeeDashboard user={session} />;
    case 'User':
      return <UserRoleDashboard user={session} />;
    case 'Industry':
      return <UserView user={session} />;
    case 'College':
      return <CollegeDashboard user={session} />;
    default:
      return <UserView user={session} />;
  }
}
