
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, CalendarClock, XCircle, FileText } from "lucide-react";
import type { VariantProps } from "class-variance-authority";

export type ExamStatus = "Completed" | "Upcoming" | "Not Attended";

interface StudentExamCardProps {
  examName: string;
  courseName: string;
  status: ExamStatus;
  examDate?: string; // Optional, relevant for upcoming or past exams
}

const statusStyles: Record<ExamStatus, {
  Icon: React.ElementType;
  badgeVariant: VariantProps<typeof Badge>["variant"];
  iconColor: string;
}> = {
  "Completed": { Icon: CheckCircle2, badgeVariant: "default", iconColor: "text-green-600" },
  "Upcoming": { Icon: CalendarClock, badgeVariant: "secondary", iconColor: "text-blue-600" },
  "Not Attended": { Icon: XCircle, badgeVariant: "destructive", iconColor: "text-red-600" },
};

export function StudentExamCard({
  examName,
  courseName,
  status,
  examDate,
}: StudentExamCardProps) {
  const { Icon, badgeVariant, iconColor } = statusStyles[status];

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
            <div>
                 <CardTitle className="text-xl flex items-center gap-2">
                    <FileText className="h-6 w-6 text-primary" />
                    {examName}
                </CardTitle>
                <CardDescription className="mt-1">
                 Course: {courseName}
                </CardDescription>
            </div>
            <Badge variant={badgeVariant} className="whitespace-nowrap">
                <Icon className={`mr-1.5 h-4 w-4 ${iconColor}`} />
                {status}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        {examDate && (
          <p className="text-sm text-muted-foreground">
            {status === "Upcoming" ? "Scheduled for: " : "Date: "}
            {examDate}
          </p>
        )}
         {status === "Not Attended" && !examDate && (
            <p className="text-sm text-destructive">This exam was missed or not submitted.</p>
        )}
      </CardContent>
      {/* Potential CardFooter for actions like "View Details" or "Start Exam" if applicable later */}
    </Card>
  );
}
