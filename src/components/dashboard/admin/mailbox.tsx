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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Search, Send, Inbox } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { type User } from "@/lib/definitions";
import { type Email, getSentEmails, sendEmail as mockSendEmail } from "@/lib/emails";

export function Mailbox({ users }: { users: User[] }) {
  const [sentEmails, setSentEmails] = useState<Email[]>(getSentEmails());
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const recipientUsers = useMemo(() => 
    users.filter(user => user.role === 'Admin' || user.role === 'Employee'), 
    [users]
  );

  const filteredEmails = useMemo(() => 
    sentEmails.filter(email => 
      email.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.body.toLowerCase().includes(searchTerm.toLowerCase())
    ), 
    [sentEmails, searchTerm]
  );

  const handleSendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const to = formData.get('recipient') as string;
    const subject = formData.get('subject') as string;
    const body = formData.get('body') as string;

    if (!to || !subject || !body) {
      toast({ variant: "destructive", title: "Error", description: "All fields are required." });
      return;
    }

    const newEmail = mockSendEmail({ to, subject, body });
    setSentEmails(prev => [newEmail, ...prev]);
    setIsComposeOpen(false);
    toast({ title: "Email Sent!", description: `Your message to ${to} has been sent.` });
  };

  return (
    <>
      <Card className="border-black/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Inbox />
              Mailbox
            </CardTitle>
            <CardDescription>Send and review messages to Admins and Employees.</CardDescription>
          </div>
          <Button onClick={() => setIsComposeOpen(true)}>
            <Mail className="mr-2" />
            Compose
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by recipient, subject, or content..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Recipient</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Sent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmails.length > 0 ? filteredEmails.map(email => (
                <TableRow key={email.id}>
                  <TableCell className="font-medium">{email.to}</TableCell>
                  <TableCell>{email.subject}</TableCell>
                  <TableCell>{formatDistanceToNow(new Date(email.sentAt))} ago</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
                    {sentEmails.length === 0 ? "Your mailbox is empty." : "No matching emails found."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <form onSubmit={handleSendEmail}>
            <DialogHeader>
              <DialogTitle>Compose New Message</DialogTitle>
              <DialogDescription>
                Select a recipient and write your message.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="recipient" className="text-right">
                  Recipient
                </Label>
                <Select name="recipient" required>
                  <SelectTrigger id="recipient" className="col-span-3">
                    <SelectValue placeholder="Select a user..." />
                  </SelectTrigger>
                  <SelectContent>
                    {recipientUsers.map(user => (
                      <SelectItem key={user.id} value={user.email}>
                        {user.name} {user.surname} ({user.role})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subject" className="text-right">
                  Subject
                </Label>
                <Input id="subject" name="subject" className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="body" className="text-right pt-2">
                  Message
                </Label>
                <Textarea id="body" name="body" className="col-span-3 min-h-[150px]" required />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">
                <Send className="mr-2" />
                Send Message
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
