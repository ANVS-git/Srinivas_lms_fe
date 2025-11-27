import { useEffect, useState } from "react";
import API from "../../api/axios";

function UpdateCategoryRequestStatusForm() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const response = await API.get("/categoryRequest/getAllPending", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setRequests(response.data.data);
    } catch (error) {
      console.error("Error fetching category requests:", error);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await API.put(`/categoryRequest/updateStatus/${id}?status=${status}`, null, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert(`Request ${status} successfully!`);
      fetchRequests(); 
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update request status!");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="form-container">
      <h3>Review Category Requests</h3>
      {requests.length === 0 ? (
        <p>No pending category requests.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Requested By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td>{req.id}</td>
                <td>{req.categoryName}</td>
                <td>{req.user?.username || "N/A"}</td>
                <td>
                  <button onClick={() => handleUpdateStatus(req.id, "APPROVED")}>Approve</button>
                  <button
                    onClick={() => handleUpdateStatus(req.id, "REJECTED")}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UpdateCategoryRequestStatusForm;
