"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Upload, Package, FileImage } from "lucide-react";

export default function UploadScorm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [price, setPrice] = useState("");
  const [paid, setPaid] = useState("free");
  const [scormFile, setScormFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [progress, setProgress] = useState(0);
  const [errors, setErrors] = useState({});
  const router = useRouter();

  function handleFileUpload(e, setFile) {
    const file = e.target.files[0];
    setFile(file);
    setProgress(30);
    setTimeout(() => setProgress(60), 1000);
    setTimeout(() => setProgress(100), 2000);
  }

  function validateForm() {
    const newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required.";
    if (paid === "paid" && !price) newErrors.price = "Price is required for paid courses.";
    if (!thumbnail) newErrors.thumbnail = "Thumbnail is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit() {
    if (!validateForm()) return;
    console.log({ title, description, category, price, paid, scormFile, thumbnail });
    router.push("/dashboard/publish");
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen">
      <motion.h2
        className="text-4xl font-bold text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Upload SCORM Course
      </motion.h2>

      {/* Course Details */}
      <motion.div
        className="bg-white dark:bg-gray-800 p-6 shadow-lg rounded-xl space-y-4"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Upload className="w-5 h-5 text-blue-500" /> Course Details
        </h3>
        <Input
          placeholder="Course Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={errors.title ? "border-red-500" : ""}
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

        <Textarea placeholder="Course Description" value={description} onChange={(e) => setDescription(e.target.value)} />

        <Select onValueChange={setCategory} defaultValue={category}>
          <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
            Category
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
            <SelectItem value="Web Development">Web Development</SelectItem>
            <SelectItem value="Design">Design</SelectItem>
            <SelectItem value="Programming">Programming</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* Upload Thumbnail */}
      <motion.div
        className="bg-white dark:bg-gray-800 p-6 shadow-lg rounded-xl"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <FileImage className="w-5 h-5 text-blue-500" /> Upload Thumbnail *
        </h3>
        <Input
          type="file"
          accept="image/*"
          onChange={(e) => handleFileUpload(e, setThumbnail)}
          className={errors.thumbnail ? "border-red-500" : ""}
        />
        {errors.thumbnail && <p className="text-red-500 text-sm">{errors.thumbnail}</p>}
        {thumbnail && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{thumbnail.name}</p>}
      </motion.div>

      {/* Upload SCORM Package */}
      <motion.div
        className="bg-white dark:bg-gray-800 p-6 shadow-lg rounded-xl"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-500" /> Upload SCORM Package
        </h3>
        <Input type="file" accept=".zip,.scorm" onChange={(e) => handleFileUpload(e, setScormFile)} />
        {scormFile && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{scormFile.name}</p>}
        <Progress value={progress} className="mt-2" />
      </motion.div>

      {/* Pricing Section */}
      <motion.div
        className="bg-white dark:bg-gray-800 p-6 shadow-lg rounded-xl"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-lg font-semibold">Pricing</h3>
        <Select onValueChange={setPaid} defaultValue="free">
          <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
            Price Type
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
          </SelectContent>
        </Select>

        {paid === "paid" && (
          <div>
            <Input
              type="number"
              placeholder="Price in USD *"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={errors.price ? "border-red-500 mt-2" : "mt-2"}
            />
            {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
          </div>
        )}
      </motion.div>

      {/* Submit Button */}
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.3 }}>
        <Button
          className="w-full text-lg bg-blue-500 hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-600"
          onClick={handleSubmit}
        >
          Submit SCORM Course
        </Button>
      </motion.div>
    </div>
  );
}
