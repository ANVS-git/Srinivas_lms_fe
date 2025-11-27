import { useState, useEffect } from "react";
import API from "../../api/axios";

function CourseRequestForm({ closeForm }) {
    const userId = localStorage.getItem("userId");

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        trainerName: "",
        subcategoryId: "",
        file: null,
        userId: userId,
    });

    const [subcategories, setSubcategories] = useState([]);

    // Fetch all subcategories
    useEffect(() => {
        const fetchSubcategories = async () => {
            try {
                const res = await API.get(`/subcategory/getAllSubcategories`);
                setSubcategories(res.data.data);
            } catch (err) {
                console.error("Error fetching subcategories:", err);
            }
        };
        fetchSubcategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.file) {
            alert("Please choose a video file.");
            return;
        }

        const payload = new FormData();
        payload.append("title", formData.title);
        payload.append("description", formData.description);
        payload.append("trainerName", formData.trainerName);
        payload.append("subcategoryId", formData.subcategoryId);
        payload.append("userId", formData.userId);
        payload.append("file", formData.file);

        try {
            await API.post("/courseRequests/submit", payload);

            alert("Course requested successfully!");
            setFormData({
                title: "",
                description: "",
                trainerName: "",
                subcategoryId: "",
                file: null,
                userId: userId,
            });

            closeForm(); // Close the popup after successful submission
        } catch (err) {
            if (err.response) {
                alert(`Error: ${err.response.status} - ${JSON.stringify(err.response.data)}`);
                console.error(err.response.data);
            } else if (err.request) {
                alert("No response from server. Please check your backend.");
                console.error(err.request);
            } else {
                alert(`Error: ${err.message}`);
                console.error(err.message);
            }
        }
    };

    return (
        <div className="course-request-form">
            <div className="popup">
                <div className="popup-content">
                    <h2>Course Request Form</h2>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Course Title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Trainer Name"
                            value={formData.trainerName}
                            onChange={(e) => setFormData({ ...formData, trainerName: e.target.value })}
                            required
                        />
                        <select
                            value={formData.subcategoryId}
                            onChange={(e) => setFormData({ ...formData, subcategoryId: e.target.value })}
                            required
                        >
                            <option value="">Select Subcategory</option>
                            {subcategories.map((sub) => (
                                <option key={sub.id} value={sub.id}>
                                    {sub.name}
                                </option>
                            ))}
                        </select>
                        <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })}
                            required
                        />
                        <button type="submit">Submit Request</button>
                    </form>
                    <button className="close-btn" onClick={closeForm}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CourseRequestForm;
