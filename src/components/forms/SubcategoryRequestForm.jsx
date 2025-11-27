import { useState } from "react";
import API from "../../api/axios";

function SubcategoryRequestForm ({closeForm}){
    const [subcategoryName, setSubcategoryName]=useState("");
    const [categoryId,setCategoryId]=useState("");
    const userId=localStorage.getItem("userId");

    const handleSubmit= async(e) => {
        e.preventDefault(); 
        try{
           const response= await API.post(`subcategoryRequest/submit`,null,{
                params:{subcategoryName, categoryId, userId},
                  headers:{
                          Authorization: `Bearer ${localStorage.getItem("token")}`
                  }
            }); 
             alert(response.data.message || "Subcategory request submitted successfully!");
             setSubcategoryName("");
             closeForm();
        }catch (error) {
                 console.error("Error submitting Subcategory request:", error);
                 alert(error.response?.data?.message || "Failed to submit Subcategory request.");
        }
    }
    
    return(
         <div className="course-request-form"> 
            <div className="popup">
                <div className="popup-content">
                      <h2>Subcategory Request Form</h2>
                      <form onSubmit={handleSubmit}>
                           <input
                               type="text"
                               placeholder="Enter Subcategory Name"
                               value={subcategoryName}
                               onChange={(e)=> setSubcategoryName(e.target.value)}
                               required
                           />
                           <input
                               type="number"
                               placeholder="Enter Category ID"
                               value={categoryId}
                               onChange={(e)=> setCategoryId(e.target.value)}
                           />
                           <button type="submit">Submit Request</button>
                      </form>
                      <button onClick={closeForm}>Close</button>
                </div>
            </div>
         </div>
    ); 
}

export default SubcategoryRequestForm;