import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileDollar, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const payslips = [
  { id: 1, name: "Payslip - July 2024.pdf", size: "128 KB" },
  { id: 2, name: "Payslip - June 2024.pdf", size: "125 KB" },
  { id: 3, name: "Payslip - May 2024.pdf", size: "130 KB" },
];

export function Payslips() {
  return (
    <Card className="border-black/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileDollar className="text-primary"/>
          Payslips
        </CardTitle>
        <CardDescription>Your recent payment records.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {payslips.map((slip) => (
            <li key={slip.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <FileDollar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{slip.name}</p>
                  <p className="text-xs text-muted-foreground">{slip.size}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" aria-label={`Download ${slip.name}`}>
                <Download className="h-5 w-5" />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
