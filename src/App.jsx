import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const revenueData = [
  { name: 'Jan', revenue: 4200, orders: 18, users: 120 },
  { name: 'Feb', revenue: 5300, orders: 24, users: 145 },
  { name: 'Mar', revenue: 6100, orders: 28, users: 172 },
  { name: 'Apr', revenue: 5900, orders: 26, users: 160 },
  { name: 'May', revenue: 7200, orders: 33, users: 190 },
  { name: 'Jun', revenue: 8100, orders: 37, users: 210 },
]

const trafficData = [
  { name: 'Search', value: 38 },
  { name: 'Direct', value: 24 },
  { name: 'Social', value: 18 },
  { name: 'Referral', value: 20 },
]

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ec4899']

const stats = [
  { label: 'Total Revenue', value: '$39.8K', delta: '+12.4%' },
  { label: 'Active Users', value: '2,184', delta: '+8.1%' },
  { label: 'Conversion Rate', value: '4.9%', delta: '+1.2%' },
  { label: 'Bounce Rate', value: '28.4%', delta: '-3.7%' },
]

function Card({ title, children, className = '' }) {
  return (
    <section className={`card ${className}`}>
      <div className="card-header">
        <h3>{title}</h3>
      </div>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">NovaDash</div>
        <nav>
          <a className="active">Dashboard</a>
          <a>Analytics</a>
          <a>Reports</a>
          <a>Settings</a>
        </nav>
      </aside>

      <main className="main">
        <header className="hero">
          <div>
            <p className="eyebrow">ReactJS + Recharts</p>
            <h1>Modern analytics dashboard</h1>
            <p className="muted">Responsive charts, cleaner spacing, and a premium UI.</p>
          </div>
          <button className="primary-btn">Export report</button>
        </header>

        <section className="stats-grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <span className="muted">{s.label}</span>
              <strong>{s.value}</strong>
              <span className="delta">{s.delta}</span>
            </div>
          ))}
        </section>

        <section className="grid two">
          <Card title="Revenue & Orders">
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.15)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="orders" fill="#22c55e" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Traffic Sources">
            <div className="chart-wrap small">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trafficData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={70}
                    outerRadius={105}
                    paddingAngle={4}
                  >
                    {trafficData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section className="grid two">
          <Card title="Users Growth">
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.15)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Area type="monotone" dataKey="users" stroke="#6366f1" fill="url(#areaFill)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Orders Trend">
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.15)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Line type="monotone" dataKey="orders" stroke="#22c55e" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>
      </main>
    </div>
  )
}