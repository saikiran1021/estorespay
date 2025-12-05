import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Role, AttendanceStatus } from "@/lib/definitions";
import { formatDistanceToNow } from 'date-fns';
import { DeleteAccountButton } from './delete-account-button';
import { Mailbox } from "./admin/mailbox";
import { IndustryManagement } from "./industry/industry-management";
import { RevenueDashboard } from "./admin/revenue";
import { CollegeManagement } from "./admin/college-management";

type UserGroup = {
  role: Role;
  users: User[];
}

const isUserActive = (lastLogin: string | null): boolean => {
  if (!lastLogin) return false;
  const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
  return new Date(lastLogin) > thirtyMinutesAgo;
};

const AttendanceBadge = ({ status }: { status: AttendanceStatus }) => {
  const variant = {
    'Present': 'bg-green-500 hover:bg-green-600 text-white',
    'Absent': 'bg-red-500 hover:bg-red-600 text-white',
    'Not Marked': 'bg-gray-400 hover:bg-gray-500 text-white',
  }[status] || 'secondary';

  return <Badge className={variant}>{status}</Badge>;
}

export function AdminView({ users, currentUser }: { users: User[], currentUser: User }) {
  const isAdmin = currentUser.role === 'Admin';
  const isSuperAdmin = currentUser.role === 'Super Admin';
  
  const groupedUsers = users.reduce((acc, user) => {
    const role = user.role;
    if (!acc[role]) {
      acc[role] = [];
    }
    acc[role].push(user);
    return acc;
  }, {} as Record<Role, User[]>);

  const roleOrder: Role[] = ['Super Admin', 'Admin', 'Employee', 'User', 'College', 'Industry'];

  const userGroups: UserGroup[] = roleOrder
    .filter(role => groupedUsers[role]) // Only include roles that have users
    .map(role => ({
      role,
      users: groupedUsers[role] || []
    }));

  const title = isSuperAdmin ? "Super Admin Dashboard" : "Admin Dashboard";
  const description = isSuperAdmin 
    ? "Manage and monitor all users in the system."
    : "Manage and monitor Employee, User, College and Industry users.";

  const showEmployeeId = (role: Role) => ['Employee'].includes(role);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
        </div>
        {(isAdmin || isSuperAdmin) && <DeleteAccountButton />}
      </div>

      {(isSuperAdmin || isAdmin) && <RevenueDashboard />}
      {(isSuperAdmin || isAdmin) && <IndustryManagement />}
      {(isSuperAdmin || isAdmin) && <CollegeManagement />}
      {isSuperAdmin && <Mailbox users={users} />}

      {userGroups.map((group) => (
        <Card key={group.role} className="border-black/20">
          <CardHeader>
            <CardTitle className="text-primary">{group.role}s</CardTitle>
            <CardDescription>A list of all {group.role.toLowerCase()} users in the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary/90">
                  <TableHead className="text-primary-foreground">Name</TableHead>
                  {showEmployeeId(group.role) && <TableHead className="text-primary-foreground">Employee ID</TableHead>}
                  <TableHead className="text-primary-foreground">Email</TableHead>
                  {group.role === 'Employee' && <TableHead className="text-primary-foreground">Attendance</TableHead>}
                  <TableHead className="text-primary-foreground">Last Login</TableHead>
                  <TableHead className="text-primary-foreground text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {group.users.length > 0 ? group.users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name} {user.surname}</TableCell>
                    {showEmployeeId(group.role) && <TableCell>{user.employeeId}</TableCell>}
                    <TableCell>{user.email}</TableCell>
                    {group.role === 'Employee' && (
                      <TableCell>
                        <AttendanceBadge status={user.attendance} />
                      </TableCell>
                    )}
                    <TableCell>{user.lastLogin ? `${formatDistanceToNow(new Date(user.lastLogin))} ago` : 'Never'}</TableCell>
                    <TableCell className="text-right">
                      {isUserActive(user.lastLogin) ? (
                        <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white">Active</Badge>
                      ) : (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={showEmployeeId(group.role) ? 6 : 5} className="text-center h-24">
                      No {group.role.toLowerCase()} users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
