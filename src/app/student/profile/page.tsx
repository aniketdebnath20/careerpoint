"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, FileText, LayoutDashboard, CalendarDays } from "lucide-react";

export default function StudentProfilePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <h1 className="text-4xl font-bold text-[hsl(var(--primary))] mb-2 flex items-center justify-center gap-3">
          <LayoutDashboard className="h-10 w-10" />
          Student Dashboard
        </h1>
        <p className="text-lg text-[hsl(var(--muted-foreground))]">
          Welcome back! Manage your courses, track your progress, and stay organized.
        </p>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        <Card className="md:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <CalendarDays className="h-6 w-6 text-[hsl(var(--primary))]" />
              Your Calendar & Attendance
            </CardTitle>
            <CardDescription>
              Select a date to mark your presence or view your schedule. (UI Demo)
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <div className="space-y-6 md:col-span-1">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-[hsl(var(--primary))]">Quick Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button asChild className="w-full" size="lg">
                <Link href="/student/certificates" className="flex items-center justify-center gap-2">
                  <Award className="h-5 w-5" />
                  View My Certificates
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full" size="lg">
                <Link href="/student/exams" className="flex items-center justify-center gap-2">
                  <FileText className="h-5 w-5" />
                  Access Exams
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">Today's Focus</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {date ? `Selected Date: ${date.toLocaleDateString()}` : "No date selected."}
              </p>
              <p className="text-sm mt-2">
                Remember to check for any upcoming assignments or announcements!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="py-8">
        <h2 className="text-2xl font-semibold text-[hsl(var(--primary))] mb-4">My Courses</h2>
        <div className="bg-[hsl(var(--card))] p-6 rounded-lg shadow-md">
          <p className="text-[hsl(var(--muted-foreground))]">
            Your enrolled courses will appear here. (Coming Soon)
          </p>
        </div>
      </section>
    </div>
  );
}
