import { createContext, useContext, useEffect, useState } from "react";

const CourseContext = createContext();

const STORAGE_KEY = "lms_data_v1";

const initial = { courses: [], materials: [] };

export const CoursesProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error(e);
    }
  }, [data]);

  const createCourse = ({ title, description, ownerEmail }) => {
    const id = `course_${Date.now()}`;
    const course = { id, title, description, ownerEmail };
    setData((d) => ({ ...d, courses: [course, ...d.courses] }));
    return course;
  };

  const getCoursesByTeacher = (email) => data.courses.filter((c) => c.ownerEmail === email);
  const getAllCourses = () => data.courses;

  const uploadMaterial = ({ courseId, fileName, dataUrl, uploadedBy }) => {
    const id = `mat_${Date.now()}`;
    const mat = { id, courseId, fileName, dataUrl, uploadedBy, uploadedAt: Date.now() };
    setData((d) => ({ ...d, materials: [mat, ...d.materials] }));
    return mat;
  };

  const getMaterialsByCourse = (courseId) => data.materials.filter((m) => m.courseId === courseId);

  return (
    <CourseContext.Provider value={{ data, createCourse, getCoursesByTeacher, getAllCourses, uploadMaterial, getMaterialsByCourse }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => useContext(CourseContext);
