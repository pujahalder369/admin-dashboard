import Navbar from "@/components/common/Navbar/Navbar";
import Footer from "@/components/common/Footer/Footer";
import Sidebar from "@/components/common/Sidebar/Sidebar";
import { Suspense } from "react";
import AuthGuard from "@/components/common/AuthGuard/AuthGuard";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex flex-1">
          <Suspense>
            <Sidebar />
          </Suspense>
          <main className="ml-64 min-w-0 flex-1 bg-white p-6 pt-20 text-black">
            {children}
          </main>
        </div>
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default DashboardLayout;
