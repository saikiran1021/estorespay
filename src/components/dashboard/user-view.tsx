import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User } from "@/lib/definitions";
import { User as UserIcon, Mail, Phone, Clock, Building, Fingerprint } from 'lucide-react';
import { format } from 'date-fns';

export function UserView({ user }: { user: User }) {
  const title = `${user.role} Dashboard`;
  
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>
      <p className="text-muted-foreground">Welcome back, {user.name}! Here is your information.</p>
      
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="border-black/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {user.role === 'College' ? <Building className="text-primary" /> : <UserIcon className="text-primary"/>}
              Your Profile
            </CardTitle>
            <CardDescription>Your personal and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {user.employeeId && (
                <div className="flex items-center">
                    <Fingerprint className="w-4 h-4 mr-3 text-muted-foreground" />
                    <span className="font-semibold mr-2">Employee ID:</span>
                    <span>{user.employeeId}</span>
                </div>
            )}
            <div className="flex items-center">
              <UserIcon className="w-4 h-4 mr-3 text-muted-foreground" />
              <span className="font-semibold mr-2">Name:</span> 
              <span>{user.name} {user.surname}</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-3 text-muted-foreground" />
              <span className="font-semibold mr-2">Email:</span> 
              <span>{user.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-3 text-muted-foreground" />
              <span className="font-semibold mr-2">Phone:</span> 
              <span>{user.phone}</span>
            </div>
             <div className="flex items-center">
              <Clock className="w-4 h-4 mr-3 text-muted-foreground" />
              <span className="font-semibold mr-2">Last Login:</span> 
              <span>
                {user.lastLogin ? format(new Date(user.lastLogin), "PPP p") : 'Never'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
