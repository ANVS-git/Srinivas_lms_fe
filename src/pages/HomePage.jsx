import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoryList from "../components/CategoryList";
import "../index.css";
import "../components/CSS/Homepage.css"

function HomePage() {
  return (
    <div className="homepage">
      <Header />
      
      {/* Hero Section with LMS Description */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Welcome to Our Learning Platform</h1>
            <p className="lms-description">
              Our Learning Management System provides a comprehensive digital environment for delivering, 
              tracking, and managing educational content. We empower learners with flexible, self-paced 
              courses while giving educators powerful tools to create engaging learning experiences. 
              With features like progress tracking, interactive materials, and mobile accessibility, 
              we make quality education accessible to everyone, anywhere.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Courses</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Categories</span>
              </div>
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Students</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Explore Our Courses</h2>
            <p>Browse through our diverse range of learning categories</p>
          </div>
          <div className="category-section">
            <CategoryList />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default HomePage;