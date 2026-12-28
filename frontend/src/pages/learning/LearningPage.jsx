import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

function LearningPage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => setCompleted(ids => [...new Set([...ids, ...(data.user.completedLessons || [])])]))
      .catch(() => console.warn('Could not load saved lessons'));
    api
      .get(`/public/courses/${courseId}`)
      .then((response) => setCourse(response.data))
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [courseId]);

  const completeLesson = async (lessonId) => {
    try {
      await api.post(`/lessons/${lessonId}/complete`);
      setCompleted(ids => [...ids, lessonId]);
    } catch (error) {
      alert(error.response?.data?.message || 'Could not save progress. Please retry.');
    }
  };

  if (loading) return <div className="container section-block"><p>Loading course...</p></div>;
  if (!course) return <div className="container section-block"><p>Course not found.</p></div>;

  return (
    <div className="container section-block learning-layout">
      <aside className="learning-sidebar">
        <h3>{course.title}</h3>
        {course.modules?.map((module) => (
          <div key={module.id} className="module-card">
            <h4>{module.title}</h4>
            <ul>
              {module.lessons?.map((lesson) => (
                <li key={lesson.id}>{lesson.title}</li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      <section className="learning-main">
        <div className="video-shell">
          <video controls src={course.modules?.[0]?.lessons?.[0]?.videoUrl || 'https://www.w3schools.com/html/movie.mp4'} />
        </div>

        <div className="detail-panel">
          <h3>Lesson plan</h3>
          {course.modules?.flatMap((module) => module.lessons).map((lesson) => (
            <div key={lesson.id} className="lesson-row">
              <div>
                <strong>{lesson.title}</strong>
                <p>{lesson.description}</p>
              </div>
              <button className="button secondary" disabled={completed.includes(lesson.id)} onClick={() => completeLesson(lesson.id)}>{completed.includes(lesson.id) ? 'Completed' : 'Complete'}</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LearningPage;
