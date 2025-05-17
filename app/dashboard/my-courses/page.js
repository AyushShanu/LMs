'use client';

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";

const courses = [
  { id: 1, title: "React for Beginners", category: "Web Development", paid: false, price: 0 },
  { id: 2, title: "Next.js Masterclass", category: "Web Development", paid: true, price: 49 },
  { id: 3, title: "Tailwind CSS Guide", category: "Design", paid: false, price: 0 },
  { id: 4, title: "JavaScript Basics", category: "Programming", paid: true, price: 29 },
];

export default function MyCourses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [paidFilter, setPaidFilter] = useState("all");

  const filteredCourses = courses.filter(course => {
    return (
      (searchTerm === "" || course.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (categoryFilter === "all" || course.category === categoryFilter) &&
      (paidFilter === "all" || (paidFilter === "free" ? !course.paid : course.paid))
    );
  });

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">My Courses</h2>
      
      <div className="flex space-x-4 mb-4">
        <Input 
          placeholder="Search courses..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Select onValueChange={setCategoryFilter} defaultValue="all">
          <SelectTrigger>Category</SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Web Development">Web Development</SelectItem>
            <SelectItem value="Design">Design</SelectItem>
            <SelectItem value="Programming">Programming</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={setPaidFilter} defaultValue="all">
          <SelectTrigger>Price</SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCourses.map(course => (
            <TableRow key={course.id}>
              <TableCell>{course.title}</TableCell>
              <TableCell>{course.category}</TableCell>
              <TableCell>{course.paid ? `$${course.price}` : "Free"}</TableCell>
              <TableCell>
                <Link href={`/edit-course/${course.id}`}>
                  <Button variant="outline">Edit</Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
