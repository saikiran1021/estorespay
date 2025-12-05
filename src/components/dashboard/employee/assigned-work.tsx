import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

const assignedWork = [
  { id: 1, task: "Develop new landing page", priority: "High", due: "2024-08-15", status: "In Progress" },
  { id: 2, task: "Fix login authentication bug", priority: "High", due: "2024-08-10", status: "Completed" },
  { id: 3, task: "Update user documentation", priority: "Medium", due: "2024-08-20", status: "Not Started" },
  { id: 4, task: "Design new dashboard icons", priority: "Low", due: "2024-08-25", status: "Not Started" },
];

const priorityVariant: { [key: string]: "destructive" | "default" | "secondary" } = {
  "High": "destructive",
  "Medium": "default",
  "Low": "secondary"
}

export function AssignedWork() {
  return (
    <Card className="border-black/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="text-primary"/>
          Assigned Work
        </CardTitle>
        <CardDescription>A list of your current tasks and their status.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assignedWork.map((work) => (
              <TableRow key={work.id}>
                <TableCell className="font-medium">{work.task}</TableCell>
                <TableCell>
                  <Badge variant={priorityVariant[work.priority] || 'secondary'}>
                    {work.priority}
                  </Badge>
                </TableCell>
                <TableCell>{work.due}</TableCell>
                <TableCell className="text-right">{work.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
