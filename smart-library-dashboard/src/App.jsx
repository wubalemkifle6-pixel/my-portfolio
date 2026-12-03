import { useState, useEffect } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut, Line } from "react-chartjs-2";

import "./App.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function toNumber(value) {
  return Number(value ?? 0);
}

function formatNumber(value) {
  return toNumber(value).toLocaleString();
}

function formatCurrency(value) {
  return toNumber(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// =====================================================
// STATISTICS CARD
// =====================================================

function StatCard({ icon, title, value, subtitle, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <div className="stat-info">
        <p>{title}</p>

        <h2>{value}</h2>

        <span>{subtitle}</span>
      </div>
    </div>
  );
}

// =====================================================
// MAIN DASHBOARD
// =====================================================

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [analytics, setAnalytics] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [lastUpdated, setLastUpdated] = useState(null);

  // ===================================================
  // FETCH LIVE DATABASE ANALYTICS
  // ===================================================

  useEffect(() => {
    let isMounted = true;

    async function fetchAnalytics() {
      try {
const response = await fetch(
  "https://smart-library-caf-system.vercel.app/api/analytics"
);

        if (!response.ok) {
          throw new Error(
            `API Error: ${response.status} ${response.statusText}`
          );
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Failed to load analytics data"
          );
        }

        if (isMounted) {
          setAnalytics(result.data);
          setError("");
          setLastUpdated(new Date());
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchAnalytics();

    // Refresh analytics every 30 seconds

    const refreshInterval = setInterval(
      fetchAnalytics,
      30000
    );

    return () => {
      isMounted = false;
      clearInterval(refreshInterval);
    };
  }, []);

  // ===================================================
  // LOADING SCREEN
  // ===================================================

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-icon">📚</div>

          <h2>Smart Library Analytics</h2>

          <p>
            Connecting to your live database...
          </p>

          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  // ===================================================
  // ERROR SCREEN
  // ===================================================

  if (error) {
    return (
      <div className="loading-screen">
        <div className="error-content">
          <div className="error-icon">⚠️</div>

          <h2>Database Connection Error</h2>

          <p>{error}</p>

          <button
            className="retry-button"
            onClick={() => window.location.reload()}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

 // =====================================================
// EXTRACT LIVE DATA
// =====================================================

const overview = analytics?.overview || {};

// IMPORTANT:
// Your API uses bookCategories, not categories.
const categories = analytics?.bookCategories || [];

const borrowingStatuses =
  analytics?.borrowingStatuses || [];

const topBooks = analytics?.topBooks || [];

const monthlyBorrowings =
  analytics?.monthlyBorrowings || [];

// Café sales is an OBJECT containing totals.
const cafeSales = analytics?.cafeSales || {};

// Product sales are stored separately in topCafeProducts.
const topCafeProducts =
  analytics?.topCafeProducts || [];

const fineAnalytics =
  analytics?.fineAnalytics || {};
  // ===================================================
  // CATEGORY CHART
  // ===================================================

  const categoryChart = {
    labels: categories.map(
      (item) => item.category || "Unknown"
    ),

    datasets: [
      {
        label: "Total Books",

        data: categories.map(
          (item) => toNumber(item.total_books)
        ),

        backgroundColor: [
          "#38bdf8",
          "#818cf8",
          "#34d399",
          "#fbbf24",
          "#fb7185",
          "#c084fc",
          "#f97316",
          "#2dd4bf",
          "#a3e635",
          "#60a5fa",
        ],

        borderRadius: 8,

        borderSkipped: false,
      },
    ],
  };

  // ===================================================
  // BORROWING STATUS CHART
  // ===================================================

  const statusChart = {
    labels: borrowingStatuses.map(
      (item) => item.status || "Unknown"
    ),

    datasets: [
      {
        data: borrowingStatuses.map(
          (item) => toNumber(item.total)
        ),

        backgroundColor: [
          "#38bdf8",
          "#34d399",
          "#fbbf24",
          "#fb7185",
          "#818cf8",
          "#c084fc",
        ],

        borderColor: "#111827",

        borderWidth: 5,

        hoverOffset: 8,
      },
    ],
  };

  // ===================================================
  // MONTHLY BORROWING CHART
  // ===================================================

  const borrowingTrend = {
    labels: monthlyBorrowings.map((item) => {
      const month = item.month;

      if (!month) {
        return "Unknown";
      }

      const date = new Date(`${month}-01`);

      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    }),

    datasets: [
      {
        label: "Borrowings",

        data: monthlyBorrowings.map(
          (item) => toNumber(item.total_borrowings)
        ),

        borderColor: "#38bdf8",

        backgroundColor:
          "rgba(56, 189, 248, 0.12)",

        fill: true,

        tension: 0.4,

        pointBackgroundColor: "#38bdf8",

        pointRadius: 5,

        pointHoverRadius: 8,
      },
    ],
  };

  // ===================================================
  // CHART OPTIONS
  // ===================================================

  const chartOptions = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#0f172a",

        titleColor: "#ffffff",

        bodyColor: "#cbd5e1",

        borderColor: "#334155",

        borderWidth: 1,
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },

        ticks: {
          color: "#94a3b8",
        },
      },

      y: {
        beginAtZero: true,

        grid: {
          color: "rgba(148, 163, 184, 0.1)",
        },

        ticks: {
          color: "#94a3b8",

          precision: 0,
        },
      },
    },
  };

  // ===================================================
  // DOUGHNUT CHART OPTIONS
  // ===================================================

  const doughnutOptions = {
    responsive: true,

    maintainAspectRatio: false,

    cutout: "75%",

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#0f172a",

        titleColor: "#ffffff",

        bodyColor: "#cbd5e1",
      },
    },
  };

// =====================================================
// INSIGHTS
// =====================================================

const totalBooks = toNumber(
  overview.total_books
);

const totalMembers = toNumber(
  overview.total_members
);

const totalBorrowings = toNumber(
  overview.total_borrowings
);

const currentlyBorrowed = toNumber(
  overview.currently_borrowed
);

const overdueBorrowings = toNumber(
  overview.overdue_borrowings
);

// Café data comes from cafeSales object
const totalCafeOrders = toNumber(
  cafeSales.total_orders ??
  overview.total_cafe_orders
);

const totalRevenue = toNumber(
  cafeSales.total_revenue
);

const popularCategory =
  categories.length > 0
    ? [...categories].sort(
        (a, b) =>
          toNumber(b.total_books) -
          toNumber(a.total_books)
      )[0]
    : null;

const popularBook =
  topBooks.length > 0
    ? topBooks[0]
    : null;

const activeMemberPercentage =
  totalMembers > 0
    ? Math.round(
        (totalBorrowings / totalMembers) * 100
      )
    : 0;

  // ===================================================
  // DASHBOARD UI
  // ===================================================

  return (
    <div className="dashboard">

      {/* ============================================= */}
      {/* SIDEBAR */}
      {/* ============================================= */}

      <aside
        className={`sidebar ${
          sidebarOpen ? "" : "collapsed"
        }`}
      >

        {/* BRAND */}

        <div className="brand">

          <div className="brand-icon">
            📚
          </div>

          <div>
            <h2>Smart Library</h2>

            <span>
              Analytics Dashboard
            </span>
          </div>

        </div>

        {/* MENU LABEL */}

        <div className="sidebar-label">
          MENU
        </div>

        {/* NAVIGATION */}

        <nav>

          <a
            className="active"
            href="#overview"
          >
            <span>▦</span>
            <span>Overview</span>
          </a>

          <a href="#books">
            <span>📖</span>
            <span>Books Analysis</span>
          </a>

          <a href="#activity">
            <span>👥</span>
            <span>Borrowing Activity</span>
          </a>

          <a href="#loans">
            <span>↗</span>
            <span>Loan Analysis</span>
          </a>

          <a href="#reports">
            <span>📊</span>
            <span>Reports</span>
          </a>

          <a href="#cafe">
            <span>☕</span>
            <span>Café Analysis</span>
          </a>

        </nav>

        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <div className="database-status">

            <span className="status-dot"></span>

            <div>
              <strong>Live Database</strong>

              <small>
                Neon PostgreSQL
              </small>
            </div>

          </div>

          <div className="profile">

            <div className="avatar">
              WK
            </div>

            <div>
              <strong>
                Data Analyst
              </strong>

              <span>
                SQL Project
              </span>
            </div>

          </div>

        </div>

      </aside>

      {/* ============================================= */}
      {/* MAIN CONTENT */}
      {/* ============================================= */}

      <main
        className={`main-content ${
          sidebarOpen ? "" : "expanded"
        }`}
        id="overview"
      >

        {/* =========================================== */}
        {/* HEADER */}
        {/* =========================================== */}

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="menu-toggle"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
              title="Toggle sidebar"
            >
              ☰
            </button>

            <div>

              <p className="breadcrumb">
                Analytics / Overview
              </p>

              <h1>
                Dashboard Overview
              </h1>

              <p className="welcome">
                Welcome to your Smart Library
                live data analytics dashboard.
              </p>

            </div>

          </div>

          <div className="topbar-actions">

            <div className="date-badge">
              📅{" "}
              {new Date().toLocaleDateString(
                "en-US",
                {
                  month: "long",
                  year: "numeric",
                }
              )}
            </div>

            <div className="notification">
              🔔
            </div>

          </div>

        </header>

        {/* =========================================== */}
        {/* DATABASE CONNECTION STATUS */}
        {/* =========================================== */}

        <div className="live-database-banner">

          <span className="status-dot"></span>

          <strong>
            Connected to Live Database
          </strong>

          <span>
            Neon PostgreSQL
          </span>

          {lastUpdated && (
            <small>
              Last updated:{" "}
              {lastUpdated.toLocaleTimeString()}
            </small>
          )}

        </div>

        {/* =========================================== */}
        {/* STATISTICS */}
        {/* =========================================== */}

        <section className="stats-grid">

          <StatCard
            icon="📚"
            title="Total Books"
            value={formatNumber(totalBooks)}
            subtitle="Books in database"
            color="blue"
          />

          <StatCard
            icon="👥"
            title="Total Members"
            value={formatNumber(totalMembers)}
            subtitle="Registered members"
            color="purple"
          />

          <StatCard
            icon="📖"
            title="Total Borrowings"
            value={formatNumber(totalBorrowings)}
            subtitle="Borrowing records"
            color="green"
          />

          <StatCard
            icon="↗"
            title="Currently Borrowed"
            value={formatNumber(currentlyBorrowed)}
            subtitle="Active borrowing"
            color="orange"
          />

        </section>

        {/* =========================================== */}
        {/* CHARTS */}
        {/* =========================================== */}

        <section className="charts-grid">

          {/* BOOKS BY CATEGORY */}

          <div
            className="panel category-panel"
            id="books"
          >

            <div className="panel-header">

              <div>

                <h3>
                  Books by Category
                </h3>

                <p>
                  Live database book distribution
                </p>

              </div>

              <span className="panel-icon">
                📊
              </span>

            </div>

            <div className="chart-container">

              {categories.length > 0 ? (
                <Bar
                  data={categoryChart}
                  options={chartOptions}
                />
              ) : (
                <p className="empty-chart">
                  No category data available.
                </p>
              )}

            </div>

          </div>

          {/* BORROWING STATUS */}

          <div
            className="panel loan-panel"
            id="loans"
          >

            <div className="panel-header">

              <div>

                <h3>
                  Borrowing Status
                </h3>

                <p>
                  Database borrowing status
                </p>

              </div>

              <span className="panel-icon">
                📈
              </span>

            </div>

            <div className="doughnut-container">

              {borrowingStatuses.length > 0 ? (
                <Doughnut
                  data={statusChart}
                  options={doughnutOptions}
                />
              ) : (
                <p className="empty-chart">
                  No borrowing data.
                </p>
              )}

              <div className="doughnut-center">

                <h2>
                  {formatNumber(totalBorrowings)}
                </h2>

                <span>
                  Total Records
                </span>

              </div>

            </div>

            {/* STATUS LEGEND */}

            <div className="legend">

              {borrowingStatuses.map(
                (item, index) => (
                  <div key={item.status}>

                    <span
                      className="legend-dot"
                      style={{
                        backgroundColor: [
                          "#38bdf8",
                          "#34d399",
                          "#fbbf24",
                          "#fb7185",
                          "#818cf8",
                          "#c084fc",
                        ][index % 6],
                      }}
                    ></span>

                    <span>
                      {item.status}
                    </span>

                    <strong>
                      {formatNumber(item.total)}
                    </strong>

                  </div>
                )
              )}

            </div>

          </div>

          {/* MONTHLY BORROWING ACTIVITY */}

          <div
            className="panel trend-panel"
            id="activity"
          >

            <div className="panel-header">

              <div>

                <h3>
                  Borrowing Activity
                </h3>

                <p>
                  Monthly borrowing records
                </p>

              </div>

              <span className="panel-icon">
                📉
              </span>

            </div>

            <div className="chart-container">

              {monthlyBorrowings.length > 0 ? (
                <Line
                  data={borrowingTrend}
                  options={chartOptions}
                />
              ) : (
                <p className="empty-chart">
                  No monthly borrowing data.
                </p>
              )}

            </div>

          </div>

          {/* TOP BORROWED BOOKS */}

          <div className="panel members-panel">

            <div className="panel-header">

              <div>

                <h3>
                  Top Borrowed Books
                </h3>

                <p>
                  Books ranked by borrowing records
                </p>

              </div>

              <span className="panel-icon">
                📚
              </span>

            </div>

            <div className="member-list">

              {topBooks.length > 0 ? (
                topBooks.map(
                  (book, index) => (
                    <div
                      className="member-row"
                      key={`${book.title}-${index}`}
                    >

                      <div className="member-rank">
                        {index + 1}
                      </div>

                      <div className="member-avatar">
                        📖
                      </div>

                      <div className="member-details">

                        <strong>
                          {book.title}
                        </strong>

                        <span>
                          Library Book
                        </span>

                      </div>

                      <div className="member-loans">

                        <strong>
                          {formatNumber(
                            book.total_borrowings
                          )}
                        </strong>

                        <span>
                          Loans
                        </span>

                      </div>

                    </div>
                  )
                )
              ) : (
                <p className="empty-chart">
                  No book borrowing records.
                </p>
              )}

            </div>

          </div>

        </section>

        {/* =========================================== */}
        {/* DATA INSIGHTS */}
        {/* =========================================== */}

        <section
          className="insights-section"
          id="reports"
        >

          <div className="section-heading">

            <div>

              <h2>
                Data Insights
              </h2>

              <p>
                Key findings from your live database
              </p>

            </div>

          </div>

          <div className="insights-grid">

            {/* POPULAR CATEGORY */}

            <div className="insight-card">

              <div className="insight-icon">
                📚
              </div>

              <div>

                <h4>
                  Largest Book Category
                </h4>

                <p>
                  {popularCategory
                    ? `${popularCategory.category} contains ${formatNumber(
                        popularCategory.total_books
                      )} books.`
                    : "No category information available."}
                </p>

              </div>

            </div>

            {/* MEMBER ACTIVITY */}

            <div className="insight-card">

              <div className="insight-icon">
                👥
              </div>

              <div>

                <h4>
                  Member Activity
                </h4>

                <p>
                  {totalMembers > 0
                    ? `${formatNumber(
                        totalMembers
                      )} registered members and ${formatNumber(
                        totalBorrowings
                      )} borrowing records.`
                    : "No member information available."}
                </p>

              </div>

            </div>

            {/* OVERDUE */}

            <div className="insight-card">

              <div className="insight-icon">
                ⚠️
              </div>

              <div>

                <h4>
                  Overdue Borrowings
                </h4>

                <p>
                  {formatNumber(
                    overdueBorrowings
                  )} overdue borrowing records.
                </p>

              </div>

            </div>

            {/* TOP BOOK */}

            <div className="insight-card">

              <div className="insight-icon">
                🏆
              </div>

              <div>

                <h4>
                  Most Borrowed Book
                </h4>

                <p>
                  {popularBook
                    ? `${popularBook.title} with ${formatNumber(
                        popularBook.total_borrowings
                      )} borrowing records.`
                    : "No borrowing data available."}
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* =========================================== */}
        {/* CAFÉ ANALYSIS */}
        {/* =========================================== */}

        <section
          className="insights-section"
          id="cafe"
        >

          <div className="section-heading">

            <div>

              <h2>
                Café Analytics
              </h2>

              <p>
                Smart Library Café performance
              </p>

            </div>

          </div>

          <div className="stats-grid">

            <StatCard
              icon="☕"
              title="Total Café Orders"
              value={formatNumber(totalCafeOrders)}
              subtitle="Database café orders"
              color="orange"
            />

            <StatCard
              icon="💰"
              title="Total Revenue"
              value={formatCurrency(totalRevenue)}
              subtitle="Recorded café revenue"
              color="green"
            />

            <StatCard
              icon="🧾"
              title="Total Fines"
              value={formatNumber(
                fineAnalytics.total_fines
              )}
              subtitle="Recorded library fines"
              color="purple"
            />

            <StatCard
              icon="💵"
              title="Fine Amount"
              value={formatCurrency(
                fineAnalytics.total_fine_amount
              )}
              subtitle="Total fine amount"
              color="blue"
            />

          </div>

         {/* CAFÉ SALES TABLE */}

<div className="panel cafe-panel">

  <div className="panel-header">

    <div>

      <h3>
        Café Product Sales
      </h3>

      <p>
        Product sales from the live database
      </p>

    </div>

    <span className="panel-icon">
      ☕
    </span>

  </div>

  <div className="cafe-table-wrapper">

    <table className="cafe-table">

      <thead>

        <tr>
          <th>Product</th>
          <th>Quantity Sold</th>
          <th>Total Sales</th>
        </tr>

      </thead>

      <tbody>

        {topCafeProducts.length > 0 ? (
          topCafeProducts.map(
            (product, index) => (
              <tr key={`${product.product_name}-${index}`}>

                <td>
                  {product.product_name}
                </td>

                <td>
                  {formatNumber(
                    product.total_quantity
                  )}
                </td>

                <td>
                  {formatCurrency(
                    product.total_sales
                  )}
                </td>

              </tr>
            )
          )
        ) : (
          <tr>

            <td colSpan="3">
              No café product sales available.
            </td>

          </tr>
        )}

      </tbody>

    </table>

  </div>

</div>
</section>
        {/* =========================================== */}
        {/* FOOTER */}
        {/* =========================================== */}

        <footer>

          <p>
            Smart Library SQL Analysis Dashboard

            <span>
              PostgreSQL · SQL · Data Analysis
            </span>
          </p>

          <p>
            © 2026 Data Analytics Project
          </p>

        </footer>

      </main>

    </div>
  );
}

export default App;