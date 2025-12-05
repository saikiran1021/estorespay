"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Check, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function WorkProgress() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const progressUpdate = formData.get("progress") as string;
    
    if (progressUpdate.trim()) {
      // In a real app, you would submit this to a server.
      console.log("Progress Update:", progressUpdate);
      toast({
        title: "Progress Submitted",
        description: "Your daily work progress has been logged.",
      });
      event.currentTarget.reset();
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Progress update cannot be empty.",
      });
    }
  };

  return (
    <Card className="border-black/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="text-primary"/>
          Daily Work Progress
        </CardTitle>
        <CardDescription>Submit your progress update for today.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            name="progress"
            placeholder="What did you work on today? e.g., 'Completed the user dashboard UI, started work on API integration...'"
            className="min-h-[120px]"
            required
          />
          <Button type="submit" className="w-full">
            <Check className="mr-2 h-4 w-4" />
            Submit Progress
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
