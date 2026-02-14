import React, { useEffect, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { useAuth } from '../../context/AuthContext';
import '../dashboard/Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const AnalyticsPage = () => {
  const { getToken } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      const token = getToken();
      const res = await fetch('/api/bookings/admin/analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const json = await res.json();
      if (res.ok) setData(json.data || []);
      setLoading(false);
    };
    fetchAnalytics();
  }, [getToken]);

  const labels = data.map(d => d.label);
  const salesData = data.map(d => d.sales);
  const commissions = data.map(d => d.commission);

  const salesChart = {
    labels,
    datasets: [
      {
        label: 'Sales (₱)',
        data: salesData,
        backgroundColor: 'rgba(212,175,55,0.6)'
      }
    ]
  };

  const commissionChart = {
    labels,
    datasets: [
      {
        label: 'Commissions (₱)',
        data: commissions,
        borderColor: 'rgba(34,197,94,0.9)',
        backgroundColor: 'rgba(34,197,94,0.3)'
      }
    ]
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Analytics</h1>
          <p>Monthly sales and commissions (last 12 months)</p>
        </div>
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner"></div></div>
      ) : (
        <div className="dashboard-container">
          <div className="dashboard-card" style={{marginBottom: '24px'}}>
            <div className="card-body">
              <h3>Monthly Sales</h3>
              <Bar data={salesChart} />
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-body">
              <h3>Monthly Commissions</h3>
              <Line data={commissionChart} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPage;
