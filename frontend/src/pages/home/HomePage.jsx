import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import CourseCard from '../../components/CourseCard';
import ProductCard from '../../components/ProductCard';

const featuredStats = [
  { label: 'Students', value: '120k+' },
  { label: 'Courses', value: '2.8k' },
  { label: 'Satisfaction', value: '4.9/5' },
  { label: 'Instructors', value: '680+' }
];

function HomePage() {
  const [courses, setCourses] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/public/courses?featured=true').catch(() => ({ data: [] })),
      api.get('/products').catch(() => ({ data: [] }))
    ])
      .then(([coursesRes, productsRes]) => {
        setCourses(coursesRes.data || []);
        setProducts((productsRes.data || []).slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-shell">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Hybrid learning platform</span>
            <h1>Build skills that move careers forward.</h1>
            <p>
              LearnSphere brings together expert-led courses, structured learning paths, and live progress tracking for students,
              instructors, and teams.
            </p>
            <div className="hero-actions">
              <Link className="button primary" to="/courses">Explore courses</Link>
              <Link className="button secondary" to="/products">Visit Store</Link>
              <Link className="button secondary" to="/login">Join now</Link>
            </div>
          </div>
          <div className="hero-panel">
            <div className="mini-card">
              <strong>8-week Bootcamp</strong>
              <span>Frontend engineering</span>
            </div>
            <div className="mini-card accent">
              <strong>92% completion</strong>
              <span>Average course completion</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-grid">
          {featuredStats.map((stat) => (
            <div key={stat.label} className="stat-box">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-header">
          <div>
            <span className="eyebrow">Featured learning</span>
            <h2>Trending courses</h2>
          </div>
          <Link to="/courses">Browse all</Link>
        </div>

        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <div className="card-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      <section className="container section-block">
        <div className="section-header">
          <div>
            <span className="eyebrow">LearnSphere Store</span>
            <h2>Featured study kits & resources</h2>
          </div>
          <Link to="/products">Shop all products</Link>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="card-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
