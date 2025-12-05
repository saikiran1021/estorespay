'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Factory,
  Presentation,
  Briefcase,
  Users,
  Plane,
  CalendarIcon,
  Send,
  Globe,
  MapPin,
  BookOpen
} from "lucide-react";
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type Program = "iv" | "seminar" | "workshop" | "domestic" | "international";

export function ProgramsDashboard() {
  const { toast } = useToast();
  const [ivDate, setIvDate] = useState<Date | undefined>();
  const [seminarDate, setSeminarDate] = useState<Date | undefined>();
  const [workshopDate, setWorkshopDate] = useState<Date | undefined>();

  const handleSubmit = (program: Program, e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(`Submitting ${program} form:`, data);
    
    toast({
      title: "Request Submitted!",
      description: `Your request for the ${program} program has been received.`,
    });
    e.currentTarget.reset();
  };

  return (
    <Card className="border-black/20 w-full">
      <CardHeader>
        <CardTitle className="text-primary flex items-center gap-2">
            <BookOpen />
            Programs Dashboard
        </CardTitle>
        <CardDescription>
          Request and manage Industrial Visits, Seminars, Workshops, and Immersion Programs.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="iv" className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-secondary/80">
            <TabsTrigger value="iv"><Factory className="mr-2"/>IV</TabsTrigger>
            <TabsTrigger value="seminar"><Presentation className="mr-2"/>Seminar</TabsTrigger>
            <TabsTrigger value="workshop"><Briefcase className="mr-2"/>Workshop</TabsTrigger>
            <TabsTrigger value="domestic"><Globe className="mr-2"/>Domestic</TabsTrigger>
            <TabsTrigger value="international"><Plane className="mr-2"/>International</TabsTrigger>
          </TabsList>
          
          <TabsContent value="iv">
            <form onSubmit={(e) => handleSubmit('iv', e)} className="p-4 bg-white rounded-md border mt-4 space-y-6">
               <h3 className="text-lg font-semibold text-foreground flex items-center"><Factory className="mr-2 text-primary"/>Industrial Visit Request</h3>
               <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="iv-date">Date of Visit</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button variant={"outline"} className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {ivDate ? format(ivDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={ivDate} onSelect={setIvDate} initialFocus />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="iv-students">Number of Students</Label>
                    <Input id="iv-students" name="students" type="number" placeholder="e.g., 50" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="iv-industry">Industry Type</Label>
                    <Input id="iv-industry" name="industry_type" placeholder="e.g., Software, Manufacturing" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="iv-place">Place / City</Label>
                    <Input id="iv-place" name="place" placeholder="e.g., Bangalore" required />
                </div>
               </div>
               <div className="space-y-4">
                 <h4 className="font-medium text-muted-foreground">Authorized Person Details</h4>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="iv-auth-name">Name</Label>
                        <Input id="iv-auth-name" name="auth_name" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="iv-auth-phone">Contact Number</Label>
                        <Input id="iv-auth-phone" name="auth_phone" type="tel" required />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="iv-auth-email">Email ID</Label>
                        <Input id="iv-auth-email" name="auth_email" type="email" required />
                    </div>
                 </div>
               </div>
               <Button type="submit" className="w-full"><Send className="mr-2"/>Submit IV Request</Button>
            </form>
          </TabsContent>

          <TabsContent value="seminar">
             <form onSubmit={(e) => handleSubmit('seminar', e)} className="p-4 bg-white rounded-md border mt-4 space-y-6">
               <h3 className="text-lg font-semibold text-foreground flex items-center"><Presentation className="mr-2 text-primary"/>Seminar Request</h3>
               <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="seminar-date">Date of Seminar</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button variant={"outline"} className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {seminarDate ? format(seminarDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={seminarDate} onSelect={setSeminarDate} initialFocus />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="seminar-students">Number of Students</Label>
                    <Input id="seminar-students" name="students" type="number" placeholder="e.g., 100" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="seminar-type">Seminar Type</Label>
                    <Input id="seminar-type" name="seminar_type" placeholder="e.g., Tech Talk, Career Guidance" required />
                </div>
                <div className="space-y-2">
                    <Label>Session Duration</Label>
                    <RadioGroup name="session_duration" defaultValue="1-day" className="flex gap-4">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="1-day" id="1-day" />
                            <Label htmlFor="1-day">1 Day Session</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="2-day" id="2-day" />
                            <Label htmlFor="2-day">2 Day Session</Label>
                        </div>
                    </RadioGroup>
                </div>
               </div>
               <div className="space-y-4">
                 <h4 className="font-medium text-muted-foreground">Authorized Person Details</h4>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="sem-auth-name">Name</Label>
                        <Input id="sem-auth-name" name="auth_name" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="sem-auth-phone">Contact Number</Label>
                        <Input id="sem-auth-phone" name="auth_phone" type="tel" required />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="sem-auth-email">Email ID</Label>
                        <Input id="sem-auth-email" name="auth_email" type="email" required />
                    </div>
                 </div>
               </div>
               <Button type="submit" className="w-full"><Send className="mr-2"/>Submit Seminar Request</Button>
             </form>
          </TabsContent>
          
          <TabsContent value="workshop">
            <form onSubmit={(e) => handleSubmit('workshop', e)} className="p-4 bg-white rounded-md border mt-4 space-y-6">
                <h3 className="text-lg font-semibold text-foreground flex items-center"><Briefcase className="mr-2 text-primary"/>Workshop Request</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="ws-date">Date of Workshop</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button variant={"outline"} className="w-full justify-start text-left font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {workshopDate ? format(workshopDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={workshopDate} onSelect={setWorkshopDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ws-students">Number of Students</Label>
                        <Input id="ws-students" name="students" type="number" placeholder="e.g., 30" required />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="ws-topic">Workshop Topic</Label>
                        <Input id="ws-topic" name="topic" placeholder="e.g., Machine Learning, Web Development" required />
                    </div>
                </div>
                 <div className="space-y-4">
                 <h4 className="font-medium text-muted-foreground">Authorized Person Details</h4>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="ws-auth-name">Name</Label>
                        <Input id="ws-auth-name" name="auth_name" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ws-auth-phone">Contact Number</Label>
                        <Input id="ws-auth-phone" name="auth_phone" type="tel" required />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="ws-auth-email">Email ID</Label>
                        <Input id="ws-auth-email" name="auth_email" type="email" required />
                    </div>
                 </div>
               </div>
                <Button type="submit" className="w-full"><Send className="mr-2"/>Submit Workshop Request</Button>
            </form>
          </TabsContent>

          <TabsContent value="domestic">
            <div className="text-center p-8 mt-4 border rounded-md">
              <Globe className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">Domestic Immersion Program details coming soon.</p>
            </div>
          </TabsContent>

          <TabsContent value="international">
            <div className="text-center p-8 mt-4 border rounded-md">
              <Plane className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">International Program details coming soon.</p>
            </div>
          </TabsContent>

        </Tabs>
      </CardContent>
    </Card>
  );
}
