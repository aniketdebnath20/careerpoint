
"use client";
import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/DatePicker";
import { CalendarDays, FilePlus, CheckSquare, Users, FileText, Award } from "lucide-react";
import { useToast } from "@/hook/use-toast";

// Placeholder data (in a real app, this would come from a backend)
const students = [
  { id: "s1", name: "Alice Wonderland" },
  { id: "s2", name: "Bob The Builder" },
  { id: "s3", name: "Charlie Brown" },
];

const exams = [
  { id: "e1", name: "Web Dev Midterm", course: "Web Development Bootcamp" },
  { id: "e2", name: "Data Science Final", course: "Data Science Fundamentals" },
];

const examFormSchema = z.object({
  examName: z.string().min(1, "Exam name is required."),
  courseName: z.string().min(1, "Course name is required."),
  examDate: z.date().optional(),
  description: z.string().optional(),
});

const certificateFormSchema = z.object({
  studentId: z.string().min(1, "Student is required."),
  certificateTitle: z.string().min(1, "Certificate title is required."),
  courseName: z.string().min(1, "Course name is required."),
  certificateDate: z.date().optional(),
});

export default function StaffDashboardPage() {
  const { toast } = useToast();

  // State for Attendance
  const [selectedStudent, setSelectedStudent] = React.useState<string>('');
  const [attendanceDate, setAttendanceDate] = React.useState<Date | undefined>(new Date());

  // State for Exam Attendance
  const [selectedExamForAttendance, setSelectedExamForAttendance] = React.useState<string>('');
  const [attendedStudents, setAttendedStudents] = React.useState<Record<string, boolean>>({});

  // State for Certificate File
  const [certificateFile, setCertificateFile] = React.useState<File | null>(null);

  const examForm = useForm<z.infer<typeof examFormSchema>>({
    resolver: zodResolver(examFormSchema),
    defaultValues: {
      examName: "",
      courseName: "",
      examDate: undefined,
      description: "",
    },
  });

  const certificateForm = useForm<z.infer<typeof certificateFormSchema>>({
    resolver: zodResolver(certificateFormSchema),
    defaultValues: {
      studentId: "",
      certificateTitle: "",
      courseName: "",
      certificateDate: undefined,
    },
  });

  const handleMarkAttendance = () => {
    if (!selectedStudent || !attendanceDate) {
      toast({ title: "Error", description: "Please select a student and a date.", variant: "destructive" });
      return;
    }
    const studentName = students.find(s => s.id === selectedStudent)?.name;
    // UI-only: In a real app, this would update the backend.
    console.log(`Marking attendance for ${studentName} on ${format(attendanceDate, "PPP")}`);
    toast({
      title: "Attendance Marked",
      description: `${studentName} marked present for ${format(attendanceDate, "PPP")}. (UI Demo)`,
    });
  };

  function onExamSubmit(values: z.infer<typeof examFormSchema>) {
    // UI-only: In a real app, this would save to backend.
    console.log("New Exam Data:", values);
    toast({
      title: "Exam Added",
      description: `${values.examName} for ${values.courseName} has been scheduled. (UI Demo)`,
    });
    examForm.reset();
  }

  const handleToggleStudentExamAttendance = (studentId: string, isAttended: boolean) => {
    setAttendedStudents(prev => ({ ...prev, [studentId]: isAttended }));
  };

  const handleRecordExamAttendance = () => {
    if (!selectedExamForAttendance) {
      toast({ title: "Error", description: "Please select an exam.", variant: "destructive" });
      return;
    }
    const examName = exams.find(e => e.id === selectedExamForAttendance)?.name;
    // UI-only: In a real app, this would save to backend.
    console.log(`Recording attendance for exam ${examName}:`, attendedStudents);
    toast({
      title: "Exam Attendance Recorded",
      description: `Attendance for ${examName} has been recorded. (UI Demo)`,
    });
    // Optionally reset attendedStudents state for the selected exam
    // setAttendedStudents({}); 
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setCertificateFile(event.target.files[0]);
    } else {
      setCertificateFile(null);
    }
  };

  function onCertificateSubmit(values: z.infer<typeof certificateFormSchema>) {
    if (!certificateFile) {
      toast({ title: "Error", description: "Please select a certificate file to upload.", variant: "destructive" });
      return;
    }
    const studentName = students.find(s => s.id === values.studentId)?.name;
    // UI-only: In a real app, this would upload the file and save data.
    console.log("Certificate Data:", values, "File:", certificateFile.name);
    toast({
      title: "Certificate Processed",
      description: `Certificate for ${studentName} (${values.certificateTitle}) is ready for upload. (UI Demo)`,
    });
    certificateForm.reset();
    setCertificateFile(null);
    // Reset file input visually (if needed, by giving it a key that changes)
    const fileInput = document.getElementById('certificateFileInput') as HTMLInputElement | null;
    if (fileInput) fileInput.value = '';
  }


  return (
    <div className="space-y-8 p-4 sm:p-6 md:p-8 lg:p-10">
      <header className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary">Staff Dashboard</h1>
        <p className="text-base md:text-lg text-muted-foreground">Manage student attendance, exams, and certificates.</p>
      </header>

      <Tabs defaultValue="attendance" className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-6">
          <TabsTrigger value="attendance" className="py-3 text-sm sm:text-base px-2 sm:px-4 text-center">
            <CalendarDays className="mr-2 h-5 w-5" /> Manage Attendance
          </TabsTrigger>
          <TabsTrigger value="exams" className="py-3 text-sm sm:text-base">
            <FileText className="mr-2 h-5 w-5" /> Manage Exams
          </TabsTrigger>
          <TabsTrigger value="certificates" className="py-3 text-sm sm:text-base">
            <Award className="mr-2 h-5 w-5" /> Manage Certificates
          </TabsTrigger>
        </TabsList>

        {/* Manage Attendance Tab */}
        <TabsContent value="attendance">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl flex items-center gap-2"><CalendarDays className="h-6 w-6 text-primary" />Mark Student Attendance</CardTitle>
              <CardDescription>Select a student and date to mark their presence.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="studentForAttendance">Select Student</Label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger id="studentForAttendance" className="w-full md:w-[300px]">
                    <SelectValue placeholder="Select a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Attendance Date</Label>
                <DatePicker date={attendanceDate} setDate={setAttendanceDate} placeholder="Select attendance date" />
              </div>
              <Button onClick={handleMarkAttendance} className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                <CheckSquare className="mr-2 h-4 w-4" /> Mark Present
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Manage Exams Tab */}
        <TabsContent value="exams">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl flex items-center gap-2"><FilePlus className="h-6 w-6 text-primary" />Add New Exam</CardTitle>
                <CardDescription>Schedule a new exam for a course.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...examForm}>
                  <form onSubmit={examForm.handleSubmit(onExamSubmit)} className="space-y-6">
                    <FormField
                      control={examForm.control}
                      name="examName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Exam Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Midterm Exam" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={examForm.control}
                      name="courseName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Course Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Web Development Bootcamp" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={examForm.control}
                      name="examDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Exam Date (Optional)</FormLabel>
                          <DatePicker
                            date={field.value}
                            setDate={field.onChange}
                            placeholder="Select exam date"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={examForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description (Optional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Any specific instructions or details..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      <FilePlus className="mr-2 h-4 w-4" /> Add Exam
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl flex items-center gap-2"><Users className="h-6 w-6 text-primary" />Record Exam Attendance</CardTitle>
                <CardDescription>Select an exam and mark students who attended.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="examForAttendance">Select Exam</Label>
                  <Select value={selectedExamForAttendance} onValueChange={setSelectedExamForAttendance}>
                    <SelectTrigger id="examForAttendance" className="w-full">
                      <SelectValue placeholder="Select an exam" />
                    </SelectTrigger>
                    <SelectContent>
                      {exams.map((exam) => (
                        <SelectItem key={exam.id} value={exam.id}>
                          {exam.name} ({exam.course})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {selectedExamForAttendance && (
                  <div className="space-y-4">
                    <Label>Students:</Label>
                    <Card className="p-4 max-h-60 overflow-y-auto border">
                      <div className="space-y-3">
                        {students.map((student) => (
                          <div key={student.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50">
                            <Checkbox
                              id={`student-exam-${student.id}`}
                              checked={attendedStudents[student.id] || false}
                              onCheckedChange={(checked) => {
                                handleToggleStudentExamAttendance(student.id, !!checked);
                              }}
                            />
                            <Label htmlFor={`student-exam-${student.id}`} className="font-normal cursor-pointer flex-grow">
                              {student.name}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </Card>
                    <Button onClick={handleRecordExamAttendance} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      <CheckSquare className="mr-2 h-4 w-4" /> Record Attendance
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Manage Certificates Tab */}
        <TabsContent value="certificates">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl flex items-center gap-2"><Award className="h-6 w-6 text-primary" />Upload Student Certificate</CardTitle>
              <CardDescription>Select a student, provide certificate details, and upload the certificate file.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...certificateForm}>
                <form onSubmit={certificateForm.handleSubmit(onCertificateSubmit)} className="space-y-6">
                  <FormField
                    control={certificateForm.control}
                    name="studentId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Student</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a student" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {students.map((student) => (
                              <SelectItem key={student.id} value={student.id}>
                                {student.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={certificateForm.control}
                    name="certificateTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Certificate Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Certified Web Developer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={certificateForm.control}
                    name="courseName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Course Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Web Development Bootcamp" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={certificateForm.control}
                    name="certificateDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date Awarded (Optional)</FormLabel>
                        <DatePicker
                          date={field.value}
                          setDate={field.onChange}
                          placeholder="Select award date"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-2">
                    <FormLabel htmlFor="certificateFileInput">Certificate File (PDF)</FormLabel>
                    <Input
                      id="certificateFileInput"
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="w-full"
                    />
                    {certificateFile && <p className="text-sm text-muted-foreground">Selected file: {certificateFile.name}</p>}
                  </div>

                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <FilePlus className="mr-2 h-4 w-4" /> Upload Certificate
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

