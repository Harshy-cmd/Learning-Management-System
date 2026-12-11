function StudentDashboardPage({ user, data }) {
  return (
    <div className="container section-block">
      <h2>Welcome back, {user.name}</h2>
      <div className="stats-grid dashboard-grid">
        <div className="stat-box"><strong>{data.overview.enrolledCourses}</strong><span>Enrolled</span></div>
        <div className="stat-box"><strong>{data.overview.completedLessons}</strong><span>Lessons complete</span></div>
        <div className="stat-box"><strong>{data.overview.certificates}</strong><span>Certificates</span></div>
        <div className="stat-box"><strong>{data.overview.notifications}</strong><span>Notifications</span></div>
      </div>

      <div className="panel-grid">
        <div className="detail-panel">
          <h3>Continue learning</h3>
          {data.progress?.map((item) => (
            <div key={item.courseId} className="list-card">
              <div className="list-topline">
                <strong>{item.title}</strong>
                <span>{item.progress}%</span>
              </div>
              <div className="progress-bar"><span style={{ width: `${item.progress}%` }} /></div>
            </div>
          ))}
        </div>

        <div className="detail-panel">
          <h3>Notifications</h3>
          {data.notifications?.map((notification) => (
            <div key={notification.id} className="list-card">
              <strong>{notification.title}</strong>
              <p>{notification.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboardPage;
