"use client"
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";

const courses = [
  { id: 1, title: "React for Beginners", creator: "John Doe", thumbnail: "/react-course.jpg" },
  { id: 2, title: "Next.js Masterclass", creator: "Jane Smith", thumbnail: "/nextjs-course.jpg" },
  { id: 3, title: "Tailwind CSS Guide", creator: "Alex Johnson", thumbnail: "/tailwind-course.jpg" },
];

export default function CourseHistory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCourses, setFilteredCourses] = useState(courses);

  function handleSearch(e) {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    setFilteredCourses(courses.filter(course => course.title.toLowerCase().includes(term)));
  }

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">My Course History</h2>
      <div className="flex space-x-4 mb-6">
        <Input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full md:w-1/2"
        />
        <Button variant="default">Filter</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))
        ) : (
          <p className="text-gray-600">No courses found.</p>
        )}
      </div>
    </div>
  );
}
