import Navbar from "@/components/common/Navbar/Navbar";
import Footer from "@/components/common/Footer/Footer";
import Sidebar from "@/components/common/Sidebar/Sidebar";
import { Suspense } from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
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
  );
};

export default DashboardLayout;
