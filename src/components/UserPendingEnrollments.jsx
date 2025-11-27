import { useEffect, useState } from "react";
import API from "../api/axios";

function UserPendingEnrollments() {
  const [pendingEnrollments, setPendingEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchPendingEnrollments = async () => {
      try {
        const res = await API.get(`/enrollment/user/${userId}/pending`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setPendingEnrollments(res.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch pending enrollments", err);
        setLoading(false);
      }
    };

    if (userId) fetchPendingEnrollments();
  }, [userId]);

  if (loading) return <p>Loading your enrollment requests...</p>;
  
  if (pendingEnrollments.length === 0) 
    return (
      <div className="no-requests">
        <h3>Your Enrollment Requests</h3>
        <p>No pending enrollment requests found.</p>
      </div>
    );

  return (
    <div className="user-requests-section">
      <h3>Your Pending Enrollment Requests</h3>
      <div className="cards-container">
        {pendingEnrollments.map((enrollment) => (
          <div key={enrollment.id} className="card enrollment-request-card">
            <h4>{enrollment.course?.title}</h4>
            <p><strong>Description:</strong> {enrollment.course?.description}</p>
            <p><strong>Trainer:</strong> {enrollment.course?.trainerName}</p>
            <p><strong>Status:</strong> 
              <span className={`status status-${enrollment.status?.toLowerCase()}`}>
                {enrollment.status}
              </span>
            </p>
           
            {enrollment.reason && (
              <p><strong>Admin Note:</strong> {enrollment.reason}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserPendingEnrollments;