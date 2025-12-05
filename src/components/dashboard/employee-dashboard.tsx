import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User } from "@/lib/definitions";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Mail, Phone, Fingerprint } from 'lucide-react';
import { AssignedWork } from "./employee/assigned-work";
import { WorkProgress } from "./employee/work-progress";
import { Documents } from "./employee/documents";
import { Payslips } from "./employee/payslips";
import { AttendanceMarker } from "./employee/attendance-marker";
import { IndustryManagement } from "./industry/industry-management";

export function EmployeeDashboard({ user }: { user: User }) {
  const profileImage = PlaceHolderImages.find(img => img.id === 'employee-profile');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">Employee Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name}! Here is your workspace.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column: Profile */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="border-black/20">
            <CardHeader className="items-center">
              {profileImage && (
                <Image
                  src={profileImage.imageUrl}
                  alt="Profile Photo"
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-primary/50"
                  data-ai-hint={profileImage.imageHint}
                />
              )}
              <CardTitle className="pt-4">{user.name} {user.surname}</CardTitle>
              <CardDescription>{user.role}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
               {user.employeeId && (
                <div className="flex items-center">
                  <Fingerprint className="w-4 h-4 mr-3 text-muted-foreground" />
                  <span>{user.employeeId}</span>
                </div>
              )}
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-muted-foreground" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-muted-foreground" />
                <span>{user.phone}</span>
              </div>
            </CardContent>
          </Card>
          <Documents />
          <Payslips />
        </div>

        {/* Right Column: Work */}
        <div className="lg:col-span-2 space-y-8">
          <AttendanceMarker initialStatus={user.attendance} />
          <WorkProgress />
          <AssignedWork />
        </div>
      </div>
      <IndustryManagement />
    </div>
  );
}
