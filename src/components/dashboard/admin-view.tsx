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
import { User, Role } from "@/lib/definitions";
import { formatDistanceToNow } from 'date-fns';
import { DeleteAccountButton } from './delete-account-button';
import { AlertCircle } from "lucide-react";

type UserGroup = {
  role: Role;
  users: User[];
}

const isUserActive = (lastLogin: string | null): boolean => {
  if (!lastLogin) return false;
  const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
  return new Date(lastLogin) > thirtyMinutesAgo;
};

export function AdminView({ users, adminId }: { users: User[], adminId: string }) {
  const groupedUsers = users.reduce((acc, user) => {
    const role = user.role;
    if (!acc[role]) {
      acc[role] = [];
    }
    acc[role].push(user);
    return acc;
  }, {} as Record<Role, User[]>);

  const userGroups: UserGroup[] = (['Super Admin', 'Admin', 'Employee', 'College'] as Role[]).map(role => ({
    role,
    users: groupedUsers[role] || []
  }));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage and monitor all users in the system.</p>
        </div>
        <DeleteAccountButton />
      </div>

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
                  <TableHead className="text-primary-foreground">Email</TableHead>
                  <TableHead className="text-primary-foreground">Phone</TableHead>
                  <TableHead className="text-primary-foreground">Last Login</TableHead>
                  <TableHead className="text-primary-foreground text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {group.users.length > 0 ? group.users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name} {user.surname}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phone}</TableCell>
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
                    <TableCell colSpan={5} className="text-center h-24">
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
