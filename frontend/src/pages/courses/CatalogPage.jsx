import { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import CourseCard from '../../components/CourseCard';

function CatalogPage() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/public/courses')
      .then((response) => setCourses(response.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses = useMemo(
    () => courses.filter((course) => course.title.toLowerCase().includes(search.toLowerCase())),
    [courses, search]
  );

  return (
    <div className="container section-block">
      <div className="section-header stacked">
        <div>
          <span className="eyebrow">Discover</span>
          <h2>All courses</h2>
        </div>
        <input
          className="search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by course name"
        />
      </div>

      {loading ? (
        <p>Loading courses...</p>
      ) : (
        <div className="card-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CatalogPage;
