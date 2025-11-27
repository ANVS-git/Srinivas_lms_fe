import { useEffect, useState } from "react";
import API from "../../api/axios";

function UpdateSubcategoryRequestStatusForm() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const response = await API.get("/subcategoryRequest/getAllPending", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setRequests(response.data.data);
    } catch (error) {
      console.error("Error fetching subcategory requests:", error);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await API.put(`/subcategoryRequest/updateStatus/${id}?status=${status}`, null, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert(`Subcategory request ${status} successfully!`);
      fetchRequests();
    } catch (error) {
      console.error("Error updating subcategory request:", error);
      alert("Failed to update subcategory request status!");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="form-container">
      <h3>Review Subcategory Requests</h3>
      {requests.length === 0 ? (
        <p>No pending subcategory requests.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Subcategory Name</th>
              <th>Category</th>
              <th>Requested By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td>{req.id}</td>
                <td>{req.subcategoryName}</td>
                <td>{req.category?.name || "N/A"}</td>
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

export default UpdateSubcategoryRequestStatusForm;
