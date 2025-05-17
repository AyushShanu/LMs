"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function CourseSummary({ course = {} }) { // ✅ Default empty object to prevent errors
  const router = useRouter();

  // Extract course details with safe fallback values
  const { title = "Untitled Course", description = "No description available", price = "Free", thumbnail, video, scorm } = course;

  function handlePublish() {
    alert("Course Published Successfully!");
    router.push("/dashboard/my-courses");
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-lg rounded-lg overflow-hidden"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Course Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            {/* Course Title */}
            <div>
              <p className="text-lg font-semibold">Title:</p>
              <p className="text-gray-700">{title}</p>
            </div>

            {/* Course Description */}
            <div>
              <p className="text-lg font-semibold">Description:</p>
              <p className="text-gray-700">{description}</p>
            </div>

            {/* Course Price */}
            <div>
              <p className="text-lg font-semibold">Price:</p>
              <p className="text-gray-700">{price ? `$${price}` : "Free"}</p>
            </div>

            {/* Uploaded Files Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {thumbnail && (
                <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
                  <p className="text-lg font-semibold mb-2">Thumbnail</p>
                  <img src={URL.createObjectURL(thumbnail)} alt="Thumbnail" className="w-full h-32 object-cover rounded-lg" />
                </div>
              )}
              {video && (
                <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
                  <p className="text-lg font-semibold mb-2">Course Video</p>
                  <p className="text-gray-600">{video.name}</p>
                </div>
              )}
              {scorm && (
                <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
                  <p className="text-lg font-semibold mb-2">SCORM Package</p>
                  <p className="text-gray-600">{scorm.name}</p>
                </div>
              )}
            </div>

            {/* Publish Button */}
            <div className="text-center mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-md"
                onClick={handlePublish}
              >
                Publish Course
              </motion.button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
