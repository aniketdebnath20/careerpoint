import { LoginForm } from "@/components/LoginForm";

export default function StudentLoginPage() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <LoginForm userType="Student" />
    </div>
  );
}
