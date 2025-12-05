import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Role } from "@/lib/definitions";
import { User as UserIcon, Mail, Phone, Clock, Building, Fingerprint, Briefcase, GraduationCap } from 'lucide-react';
import { format } from 'date-fns';

export function UserRoleDashboard({ user }: { user: User }) {
  // In a real app, this action would likely update the user's role or redirect them.
  const handleSelection = (selection: 'College' | 'Industry') => {
    alert(`You have selected: ${selection}.\nIn a real application, you would be redirected to the relevant dashboard.`);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-primary">Partner Portal</h1>
      <p className="text-muted-foreground">Welcome, {user.name}. Please select your partner type to continue.</p>
      
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Card 
          className="border-black/20 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
          onClick={() => handleSelection('College')}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Building className="text-primary h-8 w-8" />
              <span className="text-2xl">College</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Access resources, manage student applications, and connect with industry partners.</CardDescription>
          </CardContent>
        </Card>
        
        <Card 
          className="border-black/20 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
          onClick={() => handleSelection('Industry')}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Briefcase className="text-primary h-8 w-8" />
              <span className="text-2xl">Industry</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Post job openings, find skilled candidates, and collaborate on projects with academic institutions.</CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function UserView({ user }: { user: User }) {
  const title = `${user.role} Dashboard`;
  const getIcon = (role: Role) => {
    switch(role) {
      case 'Industry':
        return <Briefcase className="text-primary"/>;
      case 'College':
        return <GraduationCap className="text-primary"/>;
      default:
        return <UserIcon className="text-primary"/>;
    }
  }
  
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>
      <p className="text-muted-foreground">Welcome back, {user.name}! Here is your information.</p>
      
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="border-black/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getIcon(user.role)}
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
