
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation"; // Import useRouter

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useToast } from "@/hook/use-toast";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

interface LoginFormProps {
  userType: "Student" | "Staff";
}

export function LoginForm({ userType }: LoginFormProps) {
  const { toast } = useToast();
  const router = useRouter(); // Initialize router
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // This is a UI-only demonstration.
    // In a real app, you would handle authentication here.
    console.log(values);
    toast({
      title: "Login Attempted",
      description: `Login attempt for ${userType} with email: ${values.email}. (This is a demo)`,
      variant: "default",
    });
    form.reset();

    if (userType === "Staff") {
      router.push('/staff/dashboard'); // Redirect staff users
    }
    // For Student, you might redirect to /student/profile, e.g.:
    else if (userType === "Student") {
      router.push('/student/profile');
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl text-primary flex items-center gap-2">
          <LogIn className="h-6 w-6"/>
          {userType} Login
        </CardTitle>
        <CardDescription>
          Enter your credentials to access your {userType.toLowerCase()} account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input 
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••" 
                        {...field} 
                      />
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="icon" 
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Login as {userType}
            </Button>
          </form>
        </Form>
        {userType === "Student" && (
            <p className={cn("mt-6 text-center text-sm text-muted-foreground")}>
                Don&apos;t have an account?{' '}
                <Button variant="link" asChild className="p-0 h-auto font-medium text-primary hover:underline">
                  <Link href="#">Sign up</Link>
                </Button>
            </p>
        )}
      </CardContent>
    </Card>
  );
}
