'use client';

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, PlusCircle, Factory, CalendarIcon, Users, User, Mail, Phone, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from 'date-fns';
import { type Industry, getIndustries, addIndustry as mockAddIndustry } from "@/lib/industries";


export function IndustryManagement() {
  const [industries, setIndustries] = useState<Industry[]>(getIndustries());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [availableDate, setAvailableDate] = useState<Date | undefined>();
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const filteredIndustries = useMemo(() =>
    industries.filter(industry =>
      industry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      industry.type.toLowerCase().includes(searchTerm.toLowerCase())
    ), [industries, searchTerm]
  );

  const handleAddIndustry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const industryName = formData.get('industryName') as string;
    const industryType = formData.get('industryType') as string;
    const studentCapacity = Number(formData.get('studentCapacity'));
    const contactName = formData.get('contactName') as string;
    const contactEmail = formData.get('contactEmail') as string;
    const contactPhone = formData.get('contactPhone') as string;
    
    if (!industryName || !industryType || !studentCapacity || !contactName || !contactEmail || !contactPhone || !availableDate) {
      toast({ variant: "destructive", title: "Error", description: "All fields are required." });
      return;
    }

    const newIndustry = mockAddIndustry({ 
        name: industryName, 
        type: industryType, 
        studentCapacity, 
        availableDate: format(availableDate, 'yyyy-MM-dd'),
        contactName,
        contactEmail,
        contactPhone
    });
    setIndustries(prev => [newIndustry, ...prev].sort((a,b) => a.name.localeCompare(b.name)));
    setIsFormOpen(false);
    (e.target as HTMLFormElement).reset();
    setAvailableDate(undefined);
    toast({ title: "Industry Partner Added!", description: `${industryName} is now available for visits.` });
  };

  return (
    <>
      <Card className="border-black/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Briefcase />
              Industry Management
            </CardTitle>
            <CardDescription>Manage industry partners for student visits.</CardDescription>
          </div>
          <Button onClick={() => setIsFormOpen(true)}>
            <PlusCircle className="mr-2" />
            Add Industry
          </Button>
        </CardHeader>
        <CardContent>
           <div className="mb-4">
                <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by industry name or type..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                </div>
            </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Industry Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Available Date</TableHead>
                <TableHead>Contact</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIndustries.length > 0 ? filteredIndustries.map(industry => (
                <TableRow key={industry.id}>
                  <TableCell className="font-medium">{industry.name}</TableCell>
                  <TableCell>{industry.type}</TableCell>
                  <TableCell>{industry.studentCapacity}</TableCell>
                  <TableCell>{format(new Date(industry.availableDate), 'PPP')}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                        <span className="font-medium">{industry.contactName}</span>
                        <span className="text-xs text-muted-foreground">{industry.contactEmail}</span>
                    </div>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                     {industries.length === 0 ? "No industry partners added yet." : "No matching industries found."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[650px]">
          <form onSubmit={handleAddIndustry}>
            <DialogHeader>
              <DialogTitle>Add New Industry Partner</DialogTitle>
              <DialogDescription>
                Enter the details of the industry available for student visits.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="industryName"><Factory className="inline-block mr-2" />Industry Name</Label>
                    <Input id="industryName" name="industryName" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="industryType"><Briefcase className="inline-block mr-2" />Industry Type</Label>
                    <Input id="industryType" name="industryType" placeholder="e.g., Software, Manufacturing" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="studentCapacity"><Users className="inline-block mr-2" />Student Capacity</Label>
                    <Input id="studentCapacity" name="studentCapacity" type="number" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="availableDate"><CalendarIcon className="inline-block mr-2" />Available Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button id="availableDate" variant={"outline"} className="w-full justify-start text-left font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {availableDate ? format(availableDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={availableDate} onSelect={setAvailableDate} initialFocus />
                        </PopoverContent>
                    </Popover>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-muted-foreground border-t pt-4">Contact Person</h4>
                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="contactName"><User className="inline-block mr-2" />Name</Label>
                        <Input id="contactName" name="contactName" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contactPhone"><Phone className="inline-block mr-2" />Phone</Label>
                        <Input id="contactPhone" name="contactPhone" type="tel" required />
                    </div>
                    <div className="space-y-2 col-span-2">
                        <Label htmlFor="contactEmail"><Mail className="inline-block mr-2" />Email</Label>
                        <Input id="contactEmail" name="contactEmail" type="email" required />
                    </div>
                </div>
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
                Add Partner
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
