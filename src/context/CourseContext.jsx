import { createContext, useContext, useEffect, useState } from "react";

const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [courses, setCourses] = useState(() => {
    try {
      const savedCourses = localStorage.getItem("techlearn_courses");
      return savedCourses ? JSON.parse(savedCourses) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("techlearn_courses", JSON.stringify(courses));
  }, [courses]);

  const addCourse = (course) => {
    const newCourse = {
      id: crypto.randomUUID(),
      ...course,
      topics: [],
      createdAt: new Date().toISOString(),
    };

    setCourses((prev) => [...prev, newCourse]);
    return newCourse;
  };

  const getCourse = (id) => {
    return courses.find((course) => course.id === id);
  };

  const updateCourse = (id, updatedData) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id ? { ...course, ...updatedData } : course,
      ),
    );
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((course) => course.id !== id));
  };

  const addTopic = (courseId, topicTitle, description = "") => {
    const newTopic = {
      id: crypto.randomUUID(),
      title: topicTitle,
      description,
      createdAt: new Date().toISOString(),
    };

    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? { ...course, topics: [...course.topics, newTopic] }
          : course,
      ),
    );
  };

  const updateTopic = (courseId, topicId, updatedData) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? {
              ...course,
              topics: course.topics.map((topic) =>
                topic.id === topicId ? { ...topic, ...updatedData } : topic,
              ),
            }
          : course,
      ),
    );
  };

  const deleteTopic = (courseId, topicId) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? {
              ...course,
              topics: course.topics.filter((topic) => topic.id !== topicId),
            }
          : course,
      ),
    );
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        addCourse,
        getCourse,
        updateCourse,
        deleteCourse,
        addTopic,
        updateTopic,
        deleteTopic,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CourseContext);

  if (!context) {
    throw new Error("useCourses must be used inside CourseProvider");
  }

  return context;
}
