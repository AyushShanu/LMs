import { Card, CardContent, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export default function CourseCard({ courseId, thumbnail, title, creator }) {
  return (
    <Card className="w-full mt-10 md:w-80 shadow-lg rounded-lg overflow-hidden">
      <Image
        src={thumbnail}
        alt={title}
        width={320}
        height={180}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-4">
        <Link href={`/course/${courseId}`} passHref>
          <CardTitle className="text-lg font-bold text-blue-600 hover:underline cursor-pointer">
            {"nextjs"}
          </CardTitle>
        </Link>
        <p className="text-gray-600 text-sm dark:text-gray-200">Created by: {"ayush"}</p>
      </CardContent>
    </Card>
  );
}
