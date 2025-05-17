"use client"
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import CourseCard from "./CourseCard";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <nav className="bg-blue-600 p-4 text-white shadow-md dark:bg-slate-600">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">LMS</h1>
                    <div className="hidden md:flex space-x-6">
                        <Link href="/" className="hover:underline">Home</Link>
                        <Link href="/courses" className="hover:underline">Courses</Link>
                        <Link href="/dashboard" className="hover:underline">Dashboard</Link>
                    </div>
                    
                    
                    
                    <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
              
                {isOpen && (
                    <div className="md:hidden flex flex-col mt-2 space-y-2 bg-blue-700 p-4 rounded-lg">
                        <Link href="/" className="hover:underline">Home</Link>
                        <Link href="/courses" className="hover:underline">Courses</Link>
                        <Link href="/upload" className="hover:underline">Upload SCORM</Link>
                        <Link href="/dashboard" className="hover:underline">Dashboard</Link>
                        <SignedIn>
                            <UserButton />
                        </SignedIn>
                        <SignedOut>
                            <SignInButton>
                                <button className="bg-white text-blue-600 px-4 py-2 rounded-md">Login</button>
                            </SignInButton>
                            <SignUpButton>
                                <button className="bg-yellow-400 text-blue-900 px-4 py-2 rounded-md">Sign Up</button>
                            </SignUpButton>
                        </SignedOut>
                        
                    </div>
                  
                )}
            </nav>
            
            {/* Hero Section */}
            <section className="bg-blue-100 py-20 text-center">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Empower Your Learning with LMS</h2>
                    <p className="text-lg text-gray-700 mb-8">Access a wide range of courses, upload SCORM content, and manage your learning journey efficiently.</p>
                    <div className="flex justify-center">
                        <input 
                            type="text" 
                            placeholder="Search courses..." 
                            className="w-full md:w-1/2 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                    </div>
                </div>
            </section>

            <CourseCard/>
        </>
    );
}
