import React, { useState } from "react";
import API from "../../api/axios";

function DeleteCourseForm() {
    const [id,setId] =useState("");

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try{
            await API.delete(`/courses/deleteById/${id}`,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                }
            });
            alert("Course deleted successfully!")
            setId("");
        }catch{
            alert("Error deleting course!");
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2>Delete Course</h2>
            <input 
                type="number"
                placeholder="Enter CourseId"
                value={id}
                onChange={(e)=> setId(e.target.value)}
                required
            /> 
            <button type="submit">Delete</button>
        </form>

    );
}

export default DeleteCourseForm; 