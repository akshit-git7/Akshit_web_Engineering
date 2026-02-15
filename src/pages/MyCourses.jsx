import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useCourses } from "../context/CourseContext";
import Sidebar from "../components/Sidebar";

export default function MyCourses() {
  const { user } = useAuth();
  const { getAllCourses, getMaterialsByCourse } = useCourses();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [materials, setMaterials] = useState([]);

  useEffect(() => {
    setCourses(getAllCourses());
  }, []);

  useEffect(() => {
    if (selectedCourse) setMaterials(getMaterialsByCourse(selectedCourse.id));
    else setMaterials([]);
  }, [selectedCourse]);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">My Courses</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.map((c) => (
            <div key={c.id} onClick={() => setSelectedCourse(c)} className="bg-white p-4 rounded shadow cursor-pointer">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.description}</p>
              <p className="text-xs text-gray-400 mt-2">Instructor: {c.ownerEmail}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow mt-6 max-w-2xl">
          <h2 className="text-lg font-bold mb-4">Materials</h2>
          {!selectedCourse && <p className="text-sm text-gray-500">Select a course to view materials.</p>}
          {materials.map((m) => (
            <div key={m.id} className="flex justify-between items-center border-b py-2">
              <span>{m.fileName}</span>
              <a href={m.dataUrl} download={m.fileName} className="bg-green-600 text-white px-3 py-1 rounded">Download</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
