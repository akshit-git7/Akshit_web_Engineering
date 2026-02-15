import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCourses } from "../context/CourseContext";
import Sidebar from "../components/Sidebar";

export default function ManageUploads() {
  const { user } = useAuth();
  const { getCoursesByTeacher, uploadMaterial, getMaterialsByCourse } = useCourses();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [file, setFile] = useState(null);
  const [materials, setMaterials] = useState([]);

  useEffect(() => {
    if (user) {
      const c = getCoursesByTeacher(user.email);
      setCourses(c);
      if (c[0]) setSelectedCourse(c[0].id);
    }
  }, [user]);

  useEffect(() => {
    if (selectedCourse) setMaterials(getMaterialsByCourse(selectedCourse));
  }, [selectedCourse]);

  const handleFile = (e) => setFile(e.target.files?.[0] || null);

  const handleUpload = () => {
    if (!file || !selectedCourse) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadMaterial({ courseId: selectedCourse, fileName: file.name, dataUrl: ev.target.result, uploadedBy: user.email });
      setFile(null);
      setMaterials(getMaterialsByCourse(selectedCourse));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Manage Uploads</h1>

        <div className="bg-white p-6 rounded-xl shadow max-w-2xl">
          <label className="block mb-2">Select Course</label>
          <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} className="w-full border p-2 rounded mb-4">
            {courses.length === 0 && <option value="">No courses found</option>}
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>

          <label className="block mb-2">File</label>
          <input type="file" onChange={handleFile} className="mb-4" />
          <div className="flex gap-2">
            <button onClick={handleUpload} className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow max-w-2xl mt-6">
          <h2 className="text-lg font-bold mb-4">Materials for selected course</h2>
          {materials.length === 0 && <p className="text-sm text-gray-500">No materials yet.</p>}
          {materials.map((m) => (
            <div key={m.id} className="flex justify-between items-center border-b py-2">
              <span>{m.fileName}</span>
              <a href={m.dataUrl} download={m.fileName} className="bg-blue-500 text-white px-3 py-1 rounded">Download</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
