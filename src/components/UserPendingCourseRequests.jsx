import { useEffect, useState } from "react";
import API from "../api/axios";

function UserPendingCourseRequests() {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchPendingRequests = async () => {
      try {
        const res = await API.get(`/courseRequests/user/${userId}/pending`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setPendingRequests(res.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch pending course requests", err);
        setLoading(false);
      }
    };

    if (userId) fetchPendingRequests();
  }, [userId]);

  if (loading) return <p>Loading your course requests...</p>;
  
  if (pendingRequests.length === 0) 
    return (
      <div className="no-requests">
        <h3>Your Course Requests</h3>
        <p>No pending course requests found.</p>
      </div>
    );

  return (
    <div className="user-requests-section">
      <h3>Your Pending Course Requests</h3>
      <div className="cards-container">
        {pendingRequests.map((request) => (
          <div key={request.id} className="card course-request-card">
            <h4>{request.title}</h4>
            <p><strong>Description:</strong> {request.description}</p>
            <p><strong>Trainer:</strong> {request.trainerName}</p>
            <p><strong>Status:</strong> 
              <span className={`status status-${request.status?.toLowerCase()}`}>
                {request.status}
              </span>
            </p>
            <p><strong>Submitted:</strong> {new Date(request.createdAt).toLocaleDateString()}</p>
            {request.url && (
              <a href={request.url} target="_blank" rel="noopener noreferrer" className="btn btn-success">
                View Course Link
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserPendingCourseRequests;