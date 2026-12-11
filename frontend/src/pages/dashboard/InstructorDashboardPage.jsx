function InstructorDashboardPage({ data }) {
  return (
    <div className="container section-block">
      <h2>Instructor dashboard</h2>
      <div className="stats-grid dashboard-grid">
        <div className="stat-box"><strong>{data.stats.totalCourses}</strong><span>Total courses</span></div>
        <div className="stat-box"><strong>{data.stats.publishedCourses}</strong><span>Published</span></div>
        <div className="stat-box"><strong>{data.stats.pendingCourses}</strong><span>Pending</span></div>
        <div className="stat-box"><strong>{data.stats.totalEnrollments}</strong><span>Enrollments</span></div>
      </div>

      <div className="detail-panel">
        <h3>Your courses</h3>
        {data.courses?.map((course) => (
          <div key={course.id} className="list-card">
            <div className="list-topline">
              <strong>{course.title}</strong>
              <span>{course.status}</span>
            </div>
            <p>{course.shortDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InstructorDashboardPage;
