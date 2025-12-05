
'use client';

import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, PlusCircle, Trash2, User, Mail, Phone, Search } from "lucide-react";
import { type College, getColleges, addCollege, removeCollege } from "@/lib/colleges";

export function CollegeManagement() {
  const [colleges, setColleges] = useState<College[]>(getColleges());
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const filteredColleges = useMemo(() =>
    colleges.filter(college =>
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.authorizedPerson.toLowerCase().includes(searchTerm.toLowerCase())
    ), [colleges, searchTerm]
  );

  const handleAddCollege = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('collegeName') as string;
    const authorizedPerson = formData.get('authorizedPerson') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;

    if (!name || !authorizedPerson || !email || !phone) {
      toast({ variant: "destructive", title: "Error", description: "All fields are required." });
      return;
    }

    const newCollege = addCollege({ name, authorizedPerson, email, phone });
    setColleges(prev => [newCollege, ...prev].sort((a,b) => a.name.localeCompare(b.name)));
    setIsAddFormOpen(false);
    toast({ title: "College Added!", description: `${name} is now in the system.` });
  };

  const handleRemoveCollege = (collegeId: string) => {
    removeCollege(collegeId);
    setColleges(prev => prev.filter(c => c.id !== collegeId));
    toast({ title: "College Removed", description: "The college has been removed from the list." });
  };

  return (
    <>
      <Card className="border-black/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-primary">
              <GraduationCap />
              College Management
            </CardTitle>
            <CardDescription>Manage college partners in the system.</CardDescription>
          </div>
          <Button onClick={() => setIsAddFormOpen(true)}>
            <PlusCircle className="mr-2" />
            Add College
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by college or person..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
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
              {filteredColleges.length > 0 ? filteredColleges.map(college => (
                <TableRow key={college.id}>
                  <TableCell className="font-medium">{college.name}</TableCell>
                  <TableCell>{college.authorizedPerson}</TableCell>
                  <TableCell>{college.email}</TableCell>
                  <TableCell>{college.phone}</TableCell>
                  <TableCell className="text-right">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                         <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-4 w-4" />
                         </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the college record for {college.name}.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleRemoveCollege(college.id)} className="bg-destructive hover:bg-destructive/90">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                    {colleges.length === 0 ? "No colleges added yet." : "No matching colleges found."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isAddFormOpen} onOpenChange={setIsAddFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleAddCollege}>
            <DialogHeader>
              <DialogTitle>Add New College</DialogTitle>
              <DialogDescription>
                Enter the details of the new college partner.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                  <Label htmlFor="collegeName"><GraduationCap className="inline-block mr-2" />College Name</Label>
                  <Input id="collegeName" name="collegeName" required />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="authorizedPerson"><User className="inline-block mr-2" />Authorized Person</Label>
                  <Input id="authorizedPerson" name="authorizedPerson" required />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="email"><Mail className="inline-block mr-2" />Email</Label>
                  <Input id="email" name="email" type="email" required />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="phone"><Phone className="inline-block mr-2" />Phone</Label>
                  <Input id="phone" name="phone" type="tel" required />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">
                <PlusCircle className="mr-2" />
                Add College
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
