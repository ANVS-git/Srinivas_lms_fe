import { useEffect, useState } from "react";
import API from "../../api/axios";

function UpdateEnrollmentStatusForm() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrollments = async () => {
    try {
          const res = await API.get("/enrollment/allPending", {
              headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
             },
          }); 
      setEnrollments(res.data.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch enrollments", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const handleUpdateStatus = async (enrollmentId, action) => {
    try {
      await API.put("/enrollment/updateEnrollmentStatus", {
        enrollmentId,
        action, 
        reason: action === "reject" ? "Not eligible" : null,
      },{
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
      });
      alert(`Enrollment ${action}d successfully!`);
      fetchEnrollments(); 
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Failed to update status: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Loading enrollments...</p>;
  if (enrollments.length === 0) return <p>No pending enrollments found.</p>;

  return (
    <div>
      <h3>Update Enrollment Status</h3>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>UserId</th>
            <th>Course Title</th>
            <th>Status</th>
            <th>Action</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((enroll) => (
            <tr key={enroll.id}>
              <td>{enroll.user.id}</td>
              <td>{enroll.course?.title}</td>
              <td>{enroll.status}</td>
              <td>
                {enroll.status === "PENDING" ? (
                  <>
                    <button onClick={() => handleUpdateStatus(enroll.id, "approve")}>Approve</button>
                    <button onClick={() => handleUpdateStatus(enroll.id, "reject")}>Reject</button>
                  </>
                ) : (
                  <span>{enroll.status}</span>
                )}
              </td>
              <td>
                <input 
                    type="text"
                    placeholder="Reason" 
                    onChange={(e)=> {
                      const updated=enrollments.map((item)=> 
                           item.id ===enroll.id ? {...item, reason:e.target.value} : item
                      )
                      setEnrollments(updated); 
                    }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UpdateEnrollmentStatusForm;
