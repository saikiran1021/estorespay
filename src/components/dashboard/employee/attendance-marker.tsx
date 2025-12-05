'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarCheck, CalendarX } from 'lucide-react';
import { markAttendance } from '@/lib/actions';
import type { AttendanceStatus } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';

export function AttendanceMarker({ initialStatus }: { initialStatus: AttendanceStatus }) {
  const [status, setStatus] = useState<AttendanceStatus>(initialStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleMarkAttendance = async (newStatus: AttendanceStatus) => {
    setIsSubmitting(true);
    try {
      const result = await markAttendance(newStatus);
      if (result.success) {
        setStatus(result.newStatus);
        toast({
          title: "Attendance Marked",
          description: `You have been marked as ${result.newStatus}.`,
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to mark attendance.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusIndicator = () => {
    switch (status) {
      case 'Present':
        return <div className="w-4 h-4 rounded-full bg-green-500" />;
      case 'Absent':
        return <div className="w-4 h-4 rounded-full bg-red-500" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-gray-400" />;
    }
  };

  return (
    <Card className="border-black/20">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarCheck className="text-primary"/>
            Mark Your Attendance
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>Status:</span>
            {getStatusIndicator()}
            <span>{status}</span>
          </div>
        </CardTitle>
        <CardDescription>Select your attendance status for today.</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-4">
        <Button
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          onClick={() => handleMarkAttendance('Present')}
          disabled={isSubmitting || status === 'Present'}
        >
          <CalendarCheck className="mr-2 h-4 w-4" />
          Present
        </Button>
        <Button
          variant="destructive"
          className="w-full bg-red-600 hover:bg-red-700"
          onClick={() => handleMarkAttendance('Absent')}
          disabled={isSubmitting || status === 'Absent'}
        >
          <CalendarX className="mr-2 h-4 w-4" />
          Absent
        </Button>
      </CardContent>
    </Card>
  );
}
