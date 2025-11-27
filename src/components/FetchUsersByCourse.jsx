import API from "../api/axios";
import { useState } from "react";

function FetchUsersByCourse(){
    const [courseId,setCourseId]=useState("");
    const [users,setUsers]=useState([]);
    const [error,setError]=useState("");

    const handleFetch = async (e) => {
        e.preventDefault();
        if(!courseId){
            setError("Please enter a valid course ID.");
            return;
        }

        try{
            const res=await API.get(`/enrollment/course/${courseId}/users`,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            const users=res.data.data; 
            setUsers(users);
            setError("");
        }catch(err){
            console.error("Error fetching users:", err);
            setError("Failed to fetch users. Please check the course ID.");
            setUsers([]);
        }
    }

     return(
           <div> 
                 <h2> Fetch Users</h2>
                 <div> 
                    <input
                     type="number"
                     placeholder="Enter CourseId"
                     value={courseId}
                     onChange={(e)=> setCourseId(e.target.value)}
                     required
                     />
                    <button onClick={handleFetch} className="fetch-btn">Fetch Users</button>
                 </div>

                {error && <p className="error-text">{error}</p>}

                {users.length >0? (
                    <table>
                        <thead> 
                            <tr> 
                                <th>User ID</th>
                                <th>UserName</th>
                                <th>FullName</th>
                                <th>Phone Number</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) =>(
                              <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{`${user.firstName || ""} ${user.lastName || ""}`}</td>
                                <td>{user.phoneNumber}</td>
                                <td>{user.role}</td>
                              </tr>
                            ))}
                        </tbody>

                    </table>
                ):(
                            !error && <p>No users found for this course.</p>
                )}

           </div>
     );
}

export default FetchUsersByCourse;