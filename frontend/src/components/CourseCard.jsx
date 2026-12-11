import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';

function CourseCard({ course }) {
  return (
    <Link to={`/courses/${course.id}`} className="course-card">
      <img src={course.thumbnail} alt={course.title} />
      <div className="course-card-body">
        <div className="course-tag-row">
          <span className="tag">{course.category}</span>
          <span className="rating">★ {course.rating}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.shortDescription}</p>
        <div className="course-meta">
          <span>{course.difficulty}</span>
          <strong>{formatPrice(course.price)}</strong>
        </div>
      </div>
    </Link>
  );
}

export default CourseCard;
