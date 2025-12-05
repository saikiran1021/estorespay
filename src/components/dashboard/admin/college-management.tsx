"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2, UserPlus, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { College } from "@/lib/definitions";

// This is now mock data. In a real app, this would come from a database.
const initialColleges: College[] = [
    { id: 'col1', name: 'State University', authorizedPerson: 'Dr. Jane Smith', email: 'j.smith@stateu.edu', phone: '555-123-4567' },
    { id: 'col2', name: 'City College', authorizedPerson: 'Prof. John Doe', email: 'j.doe@citycoll.edu', phone: '555-987-6543' },
];


export function CollegeManagement() {
  const [colleges, setColleges] = React.useState<College[]>(initialColleges);

  const handleAddCollege = () => {
    // In a real app, this would open a form/dialog to add a new college
    console.log("Add new college clicked");
  };

  const handleDeleteCollege = (collegeId: string) => {
    setColleges(colleges.filter((c) => c.id !== collegeId));
  };

  return (
    <Card className="border-black/20">
      <CardHeader>
        <CardTitle className="text-primary flex items-center gap-2">
            <GraduationCap />
            Manage Colleges
        </CardTitle>
        <CardDescription>
          View, add, or remove colleges from the system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex justify-end">
          <Button onClick={handleAddCollege}>
            <UserPlus className="mr-2" />
            Add College
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>College Name</TableHead>
              <TableHead>Authorized Person</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {colleges.map((college) => (
              <TableRow key={college.id}>
                <TableCell className="font-medium">{college.name}</TableCell>
                <TableCell>{college.authorizedPerson}</TableCell>
                <TableCell>{college.email}</TableCell>
                <TableCell>{college.phone}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteCollege(college.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
