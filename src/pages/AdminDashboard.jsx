import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoryList from "../components/CategoryList";
import AddCategoryForm from "../components/forms/AddCategoryForm";
import AddSubcategoryForm from "../components/forms/AddSubcategoryForm";
import AddCourseForm from "../components/forms/AddCourseForm";
import DeleteCategoryForm from "../components/forms/DeleteCategoryForm";
import DeleteSubcategoryForm from "../components/forms/DeleteSubcategoryForm";
import DeleteCourseForm from "../components/forms/DeleteCourseForm";
import UpdateEnrollmentStatusForm from "../components/forms/UpdateEnrollmentStatusForm";
import UpdateCategoryRequestStatusForm  from "../components/forms/UpdateCategoryRequestStatusForm";
import UpdateSubcategoryRequestStatusForm from "../components/forms/UpdateSubcategoryRequestStatusForm";
import UpdateCourseRequestStatusForm from "../components/forms/UpdateCourseRequestStatusForm";
import FetchUsersByCourse from "../components/FetchUsersByCourse";
import FetchCoursesByUser from "../components/FetchCoursesByUser";
import HomePage from "./HomePage";


function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("categories");

  return (
    <>
      <Header />
      <main className="dashboard">
        <h2>Admin Dashboard</h2>

        <div className="admin-tabs">
          <button className={activeSection === "courses" ? "active" : ""} onClick={() => setActiveSection("categories")}>View Categories</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("addCategory")}>Add Category</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("addSubcategory")}>Add Subcategory</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("addCourse")}>Add Course</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("deleteCategory")}>Delete Category</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("deleteSubcategory")}>Delete Subcategory</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("deleteCourse")}>Delete Course</button>
          <button className={activeSection === "courses" ? "active" : ""}onClick={() => setActiveSection("fetchCoursesByUser")}>Fetch Courses By User</button>
          <button className={activeSection === "courses" ? "active" : ""} onClick={() => setActiveSection("fetchUsersByCourse")}>Fetch Users By Course</button>
          <button className={activeSection === "courses" ? "active" : ""} onClick={() => setActiveSection("updateStatusOfEnrollments")}>Update Status Of Enrollments</button>
          <button className={activeSection === "courses" ? "active" : ""} onClick={() => setActiveSection("updateStatusOfCategoryRequests")}>Review Category Requests</button>
          <button className={activeSection === "courses" ? "active" : ""} onClick={() => setActiveSection("updateStatusOfSubcategoryRequests")}>Review SubCategory Requests</button>
          <button className={activeSection === "courses" ? "active" : ""} onClick={() => setActiveSection("updateStatusOfCourseRequests")}>Review Course Requests</button>
        </div>

        {activeSection === "categories" && <CategoryList showIds/>}

        <div className="admin-content">
          {activeSection === "addCategory" && <AddCategoryForm />}
          {activeSection === "addSubcategory" && <AddSubcategoryForm />}
          {activeSection === "addCourse" && <AddCourseForm />}
          {activeSection === "deleteCategory" && <DeleteCategoryForm />}
          {activeSection === "deleteSubcategory" && <DeleteSubcategoryForm />}
          {activeSection === "deleteCourse" && <DeleteCourseForm />}
          {activeSection === "fetchCoursesByUser" && <FetchCoursesByUser />}
          {activeSection === "fetchUsersByCourse" && <FetchUsersByCourse />}
          {activeSection === "updateStatusOfEnrollments" && <UpdateEnrollmentStatusForm />}
          {activeSection === "updateStatusOfCategoryRequests" && <UpdateCategoryRequestStatusForm />}
          {activeSection === "updateStatusOfSubcategoryRequests" && <UpdateSubcategoryRequestStatusForm />}
          {activeSection === "updateStatusOfCourseRequests" && <UpdateCourseRequestStatusForm />}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AdminDashboard;
