import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 grid grid-cols-12">
      {/* Sidebar */}
      <aside className="col-span-2 bg-white shadow-lg hidden md:block">
        <Sidebar />
      </aside>
      {/* Main Content */}
      <main className="col-span-full md:col-span-10 p-8">{children}</main>
    </div>
  );
}
