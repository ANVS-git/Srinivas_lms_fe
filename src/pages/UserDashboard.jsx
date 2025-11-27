import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState,useRef } from "react";
import CategoryList from "../components/CategoryList";
import ApprovedCourses from "../components/ApprovedCourses";
import CourseRequestForm from "../components/forms/CourseRequestForm";
import UserPendingCourseRequests from "../components/UserPendingCourseRequests"; 
import UserPendingEnrollments from "../components/UserPendingEnrollments"; 
import CategoryRequestForm from "../components/forms/CategoryRequestForm";
import SubcategoryRequestForm from "../components/forms/SubcategoryRequestForm";

function UserDashboard() {
  const [showCourseRequestForm, setShowCourseRequestForm] = useState(false);
  const [showCategoryRequestForm,setShowCategoryRequestForm]=useState(false);
  const [showSubcategoryRequestForm,setShowSubcategoryRequestForm]=useState(false);
  const [activeSection, setActiveSection] = useState("enrolled"); 

 
  const sectionRef=useRef(null); 

  const scrollToSection = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  return (
    <>
      <Header />
      <main className="dashboard">
        <h2>User Dashboard</h2>
        
        {/* Navigation Tabs */}
        <div className="user-tabs">
          <button 
            className={activeSection === "courses" ? "active" : ""}
            onClick={scrollToSection}
          >
            Browse Courses
            
          </button>
          <button 
            className={activeSection === "enrolled" ? "active" : ""}
            onClick={() => setActiveSection("enrolled")}
          >
            My Enrolled Courses
          </button>

          <button 
            className={activeSection === "pendingEnrollments" ? "active" : ""}
            onClick={() => setActiveSection("pendingEnrollments")}
          >
            Pending Enrollments
          </button>

          <button 
            className={activeSection === "pendingCourseRequests" ? "active" : ""}
            onClick={() => setActiveSection("pendingCourseRequests")}
          >
            My Course Requests
          </button>
          
        <div>
            <button 
              className="course-request-btn"
              onClick={()=>setShowCategoryRequestForm(true)}
          >
            Upload New Category
          </button>
          <button 
              className="course-request-btn"
              onClick={()=>setShowSubcategoryRequestForm(true)}
          >
            Upload New Subcategory
          </button>
          <button 
            className="course-request-btn"
            onClick={() => setShowCourseRequestForm(true)}
          >
            Upload New Course
          </button>
        </div>
        </div>

        <div className="user-content">
          {activeSection === "enrolled" && <ApprovedCourses />}
          {activeSection === "pendingEnrollments" && <UserPendingEnrollments />}
          {activeSection === "pendingCourseRequests" && <UserPendingCourseRequests />}
        </div>
        <CategoryList ref={sectionRef} className="CategoryList"/>
      </main>
      <Footer />
      
      {showCategoryRequestForm && <CategoryRequestForm closeForm={() => setShowCategoryRequestForm(false)} />}
      {showSubcategoryRequestForm && <SubcategoryRequestForm closeForm={() => setShowSubcategoryRequestForm(false)} />}
      {showCourseRequestForm && <CourseRequestForm closeForm={() => setShowCourseRequestForm(false)} />}
    </>
  );
}

export default UserDashboard;