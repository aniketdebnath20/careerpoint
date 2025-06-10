import { LoginForm } from "@/components/LoginForm";

export default function StaffLoginPage() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <LoginForm userType="Staff" />
    </div>
  );
}
