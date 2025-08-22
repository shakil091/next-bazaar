import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg hidden md:block">
          <Sidebar />
        </aside>
        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}