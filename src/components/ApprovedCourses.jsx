import { useEffect, useState } from "react";
import API from "../api/axios";
import VideoPlayer from "./forms/VideoPlayer";

function ApprovedCourses() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [videosMap, setVideosMap] = useState({}); // store videos for each course
  const [activeVideo, setActiveVideo] = useState(null); // store selected video
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchCoursesAndVideos = async () => {
      try {
        // 1️⃣ Fetch approved courses
        const res = await API.get(`/enrollment/user/${userId}/approved-courses`);
        const enrollments = res.data.data || [];
        const courses = enrollments.map(e => e.course);
        setEnrolledCourses(courses);

        // 2️⃣ Fetch videos for each course
        const videoMap = {};
        await Promise.all(
          courses.map(async course => {
            const videoRes = await API.get(`/videos/course/${course.courseId}`);
            videoMap[course.courseId] = videoRes.data || []; // your API returns array of VideoMetadata
          })
        );
        setVideosMap(videoMap);

      } catch (err) {
        console.error("Error fetching courses or videos:", err);
      }
    };

    if (userId) fetchCoursesAndVideos();
  }, [userId]);

  if (enrolledCourses.length === 0)
    return <p style={{ textAlign: "center", marginTop: "20px" }}>You haven’t enrolled in any courses yet.</p>;

  return (
    <div>
      <h3 style={{ textAlign: "center", width: "100%" }}>Your Enrolled Courses</h3>
      <div className="cards-container course-grid">
        {enrolledCourses.map(course => {
          const courseVideos = videosMap[course.courseId] || [];

          return (
            <div key={course.courseId} className="card course-card">
              <h4>{course.title}</h4>
              <p>{course.description}</p>
              <p><b>Trainer:</b> {course.trainerName}</p>

              {courseVideos.length > 0 ? (
                <>
                  <button
                    onClick={() => setActiveVideo(courseVideos[0])} // play first video
                    className="btn btn-success"
                  >
                    Go To Course
                  </button>

                  {activeVideo && activeVideo.courseId === course.courseId && (
                    <VideoPlayer
                      videoMetadataId={activeVideo.id} // pass VideoMetadata _id
                      onClose={() => setActiveVideo(null)}
                    />
                  )}
                </>
              ) : (
                <p>No videos available</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ApprovedCourses;
