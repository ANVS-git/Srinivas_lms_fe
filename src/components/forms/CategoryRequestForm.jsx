import { useState } from "react";
import API from "../../api/axios";  

function CategoryRequestForm({closeForm}){
    const [categoryName ,setCategoryName]=useState("");
    const userId=localStorage.getItem("userId");

    const handleSubmit =async(e) =>{
        e.preventDefault();
        if (!categoryName.trim()) {
               alert("Please enter a category name.");
               return;
        }

         try{
            const response=await API.post(`/categoryRequest/submit`,null,
                {
                    params:{categoryName,userId},
                    headers:{
                          Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            alert(response.data.message || "Category request submitted successfully!");
            setCategoryName("");
            closeForm();
         } catch (error) {
                 console.error("Error submitting category request:", error);
                 alert(error.response?.data?.message || "Failed to submit category request.");
        }
    }

    return( 
        <div className="course-request-form">
            <div className="popup">
                <div className="popup-content">

                    <h2>Category Request Form</h2>
                    <form onSubmit={handleSubmit}>
                       <input type="text"
                              placeholder="Enter CategoryName"
                              value={categoryName}
                              onChange={(e)=>setCategoryName(e.target.value)}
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

export default CategoryRequestForm; 