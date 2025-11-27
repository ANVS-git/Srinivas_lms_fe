import React, { useState } from "react";
import API from "../api/axios";

function FetchCoursesByUser() {
    const [userId, setUserId] = useState("");
    const [courses, setCourses] = useState([]);
    const [error,setError] = useState("");

    const handleFetch = async(e) => {
        e.preventDefault();
        try{
            const res=await API.get(`enrollment/user/${userId}/courses`,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                }
            });
            const enrollments=res.data.data || []; 
            const courses=enrollments.map((e)=> e.course); 
            setCourses(courses);
            setError("");
        }catch(err) {
            console.error("Failed to fetch courses for user", err);
            setError("Failed to fetch courses. Please check the user ID.");
            setCourses([]);
        }
    }

    return(
         <div> 
            <h2>Fetch Courses</h2>
            <div> 
                <input 
                    type="number"
                    placeholder="Enter UserId"
                    value={userId}
                    onChange={(e)=> setUserId(e.target.value) }
                    required
                /> 
                <button onClick={handleFetch} className="fetch-btn">Fetch Courses</button>
            </div>

         {error && <p className="error-text">{error}</p>}

         {courses.length>0 ? (
            <table> 
                <thead> 
                    <tr> 
                        <th>Course ID</th>
                        <th>Course Title</th>
                        <th>Description</th>
                        <th>TrainerName</th>
                    </tr>
                </thead>
                <tbody> 
                    {courses.map((course) => (
                        <tr key={course.id}>
                            <td>{course.courseId}</td>
                            <td>{course.title}</td>
                            <td>{course.description}</td>
                            <td>{course.trainerName}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
         ):(
            !error && <p>No courses found for this user.</p>
         )}
     </div>
    ); 
}

export default FetchCoursesByUser; 