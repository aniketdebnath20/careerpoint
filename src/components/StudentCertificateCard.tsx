
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Download } from "lucide-react";

interface StudentCertificateCardProps {
  title: string;
  courseName: string;
  dateAwarded: string;
  downloadLink?: string; // Placeholder for actual download functionality
}

export function StudentCertificateCard({
  title,
  courseName,
  dateAwarded,
  downloadLink = "#",
}: StudentCertificateCardProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Award className="h-6 w-6 text-accent" />
              {title}
            </CardTitle>
            <CardDescription className="mt-1">
              Awarded for completion of: {courseName}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">Date Awarded: {dateAwarded}</p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <a href={downloadLink} download target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
            <Download className="h-4 w-4" />
            Download Certificate
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
