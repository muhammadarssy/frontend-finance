import { BottomNav } from "@/components/bottom-nav";
import { AuthGuard } from "@/components/auth-guard";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen pb-20">
        {children}
        <BottomNav />
      </div>
    </AuthGuard>
  );
}
