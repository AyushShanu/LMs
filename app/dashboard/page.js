'use client';
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Menu, Upload, File, Video, Package } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

const statsData = [
  { name: "Total Logins", value: 1200 },
  { name: "Total Courses", value: 25 },
];

export default function Dashboard() {
  const router = useRouter();

  return (
    <div className="flex bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen">
      {/* Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="md:hidden fixed top-4 left-4 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-4 bg-gray-100 dark:bg-gray-800">
          <nav className="flex flex-col space-y-4">
            <Link href="/dashboard"><Button variant="ghost">Dashboard</Button></Link>
            <Link href="/dashboard/my-courses"><Button variant="ghost">My Courses</Button></Link>
          </nav>
        </SheetContent>
      </Sheet>

      <aside className="hidden md:flex flex-col w-64 bg-gray-200 dark:bg-gray-800 p-6 h-screen">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>
        <nav className="flex flex-col space-y-4">
          <Link href="/dashboard"><Button variant="ghost">Dashboard</Button></Link>
          <Link href="/dashboard/my-courses"><Button variant="ghost">My Courses</Button></Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">My Dashboard</h2>

          {/* Upload Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md flex items-center gap-2">
                <Upload className="w-5 h-5" /> Upload Course
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Upload Options</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/dashboard/upload-scorm")}>
                <Package className="w-4 h-4 mr-2 text-purple-600" /> Upload SCORM Package
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/dashboard/upload-video-file")}>
                <Video className="w-4 h-4 mr-2 text-green-600" /> Upload Video & File
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/dashboard/upload-file")}>
                <File className="w-4 h-4 mr-2 text-blue-600" /> Upload File Only
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Graph Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Total Logins Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-4">Total Logins</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[statsData[0]]}>
                <XAxis dataKey="name" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip />
                <Bar dataKey="value" fill="#3182ce" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Total Courses Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 shadow-md rounded-lg">
            <h3 className="text-lg font-bold mb-4">Total Courses</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[statsData[1]]}>
                <XAxis dataKey="name" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip />
                <Bar dataKey="value" fill="#FF8042" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
