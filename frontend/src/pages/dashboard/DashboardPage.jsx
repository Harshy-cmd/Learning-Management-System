import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import AdminDashboardPage from './AdminDashboardPage';
import InstructorDashboardPage from './InstructorDashboardPage';
import StudentDashboardPage from './StudentDashboardPage';

function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const endpoint = user.role === 'student'
      ? '/dashboard/student'
      : user.role === 'instructor'
        ? '/dashboard/instructor'
        : '/dashboard/admin';

    api
      .get(endpoint)
      .then((response) => setData(response.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="container section-block"><p>Loading dashboard...</p></div>;
  if (!data) return <div className="container section-block"><p>Unable to load dashboard.</p></div>;

  if (user.role === 'student') return <StudentDashboardPage user={user} data={data} />;
  if (user.role === 'instructor') return <InstructorDashboardPage data={data} />;
  return <AdminDashboardPage data={data} />;
}

export default DashboardPage;
