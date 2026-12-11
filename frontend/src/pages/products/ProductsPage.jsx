import { useEffect, useState } from 'react';
import api from '../../services/api';
import ProductCard from '../../components/ProductCard';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/products/categories')
      .then((response) => setCategories(response.data))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .get('/products', {
        params: {
          search: search || undefined,
          category: category !== 'all' ? category : undefined,
          sort: sort || undefined
        }
      })
      .then((response) => setProducts(response.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [search, category, sort]);

  return (
    <div className="container section-block">
      <div className="section-header stacked">
        <div>
          <span className="eyebrow">LearnSphere Store</span>
          <h2>Learning Kits, Books & Bundles</h2>
        </div>

        <div className="store-controls">
          <input
            className="search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by product name..."
          />

          <select
            className="filter-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort by price"
          >
            <option value="">Sort: Featured</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className="category-chip-bar">
        <button
          type="button"
          className={`filter-chip ${category === 'all' ? 'active' : ''}`}
          onClick={() => setCategory('all')}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-chip ${category === cat.id ? 'active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading store products...</p>
      ) : products.length === 0 ? (
        <div className="detail-panel empty-state">
          <h3>No matching products found</h3>
          <p className="muted-copy">Try adjusting your search query or selected category.</p>
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              setSearch('');
              setCategory('all');
              setSort('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
