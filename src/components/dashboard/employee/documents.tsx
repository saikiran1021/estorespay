import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const documents = [
  { id: 1, name: "Employee Handbook.pdf", size: "1.2 MB" },
  { id: 2, name: "Onboarding Checklist.docx", size: "45 KB" },
  { id: 3, name: "NDA.pdf", size: "256 KB" },
];

export function Documents() {
  return (
    <Card className="border-black/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="text-primary"/>
          Documents
        </CardTitle>
        <CardDescription>Important company and personal documents.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {documents.map((doc) => (
            <li key={doc.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.size}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" aria-label={`Download ${doc.name}`}>
                <Download className="h-5 w-5" />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
