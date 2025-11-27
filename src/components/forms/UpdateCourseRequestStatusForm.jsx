import { useState, useEffect } from "react";
import API from "../../api/axios";
import VideoPlayer from "./VideoPlayer";

function UpdateCourseRequestStatusForm() {
  const [courseRequests, setCourseRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [videosMap, setVideosMap] = useState({});
  const [activeVideo, setActiveVideo] = useState(null);


  const fetchPendingRequests = async () => {
    try {
      const res = await API.get("/courseRequests/pending", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
     const requests = res.data.data || [];
setCourseRequests(requests);

// 🔥 Fetch videos for each course
const videoMap = {};

await Promise.all(
  requests.map(async (req) => {
    if (!req.courseId) return;

    try {
      const videoRes = await API.get(`/videos/course/${req.courseId}`);
      videoMap[req.courseId] = videoRes.data || [];
    } catch  {
      videoMap[req.courseId] = [];
    }
  })
);

setVideosMap(videoMap);
setLoading(false);

    } catch (err) {
      console.error("Failed to fetch course requests", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  // Handle approve/reject
  const handleUpdateStatus = async (requestId, status) => {
    try {
      await API.put(`/courseRequests/updateStatus`, null, {
        params: { requestId, status },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert(`Course request ${status}d successfully!`);
      fetchPendingRequests(); // refresh list
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Failed to update status: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Loading course requests...</p>;
  if (courseRequests.length === 0) return <p>No pending course requests found.</p>;

  return (
    <div>
      <h3>Review Course Requests</h3>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>RequestID</th>
            <th>User</th>
            <th>Title</th>
            <th>Description</th>
            <th>Trainer</th>
            <th>Video</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courseRequests.map((req) => (
            <tr key={req.id}>
              <td>{req.id}</td>
              <td>{req.user?.username}</td>
              <td>{req.title}</td>
              <td>{req.description}</td>
              <td>{req.trainerName}</td>

              <td>
  {videosMap[req.courseId] && videosMap[req.courseId].length > 0 ? (
    <>
      <button onClick={() => setActiveVideo(videosMap[req.courseId][0])}>
        Go To Course
      </button>

      {activeVideo && activeVideo.courseId === req.courseId && (
        <VideoPlayer
          videoMetadataId={activeVideo.id}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  ) : (
    "No Videos Available"
  )}
</td>



              <td>{req.status}</td>
              <td>
                {req.status === "PENDING" ? (
                  <>
                    <button onClick={() => handleUpdateStatus(req.id, "APPROVED")}>Approve</button>
                    <button onClick={() => handleUpdateStatus(req.id, "REJECTED")}>Reject</button>
                  </>
                ) : (
                  <span>{req.status}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UpdateCourseRequestStatusForm;
