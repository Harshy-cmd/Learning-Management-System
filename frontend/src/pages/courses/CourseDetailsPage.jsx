import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatPrice';

function CourseDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/public/courses/${id}`)
      .then((response) => setCourse(response.data))
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.post(`/courses/${id}/enroll`);
      navigate(`/learning/${id}`);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="container section-block"><p>Loading course...</p></div>;
  if (!course) return <div className="container section-block"><p>Course not found.</p></div>;

  const isEnrolled = user && (user.enrollments || []).includes(course.id);

  return (
    <div className="container section-block course-detail">
      <div className="detail-hero">
        <img src={course.thumbnail} alt={course.title} />
        <div className="detail-copy">
          <span className="eyebrow">{course.category}</span>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="meta-list">
            <span>Difficulty: {course.difficulty}</span>
            <span>Language: {course.language}</span>
            <span>Enrollments: {course.enrollmentCount}</span>
          </div>
          <div className="detail-actions">
            <button className="button primary" onClick={handleEnroll}>
              {isEnrolled ? 'Continue learning' : `Enroll now · ${formatPrice(course.price)}`}
            </button>
            <span className="course-price">⭐ {course.rating}</span>
          </div>
        </div>
      </div>

      <div className="detail-columns">
        <div className="detail-panel">
          <h3>What you will learn</h3>
          <ul className="bullet-list">
            {course.learningObjectives?.map((objective) => <li key={objective}>{objective}</li>)}
          </ul>
        </div>

        <div className="detail-panel">
          <h3>Course structure</h3>
          {course.modules?.map((module) => (
            <div key={module.id} className="module-card">
              <h4>{module.title}</h4>
              <ul>
                {module.lessons?.map((lesson) => <li key={lesson.id}>{lesson.title}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CourseDetailsPage;
