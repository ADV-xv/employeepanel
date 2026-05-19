import { useEffect, useMemo, useState } from 'react'
import './App.css'
import users from './components/employee_data.json'
import EmployeeCard from './components/EmployeeCard.jsx'

const statusFilters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

const sortOptions = [
  { value: 'name', label: 'Name' },
  { value: 'status', label: 'Status' },
  { value: 'age', label: 'Age' },
  { value: 'skills', label: 'Skill count' },
]

function App() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [skillFilter, setSkillFilter] = useState('all')
  const [sortKey, setSortKey] = useState('name')
  const [viewMode, setViewMode] = useState('grid')
  const [theme, setTheme] = useState('light')
  const [selectedUsers, setSelectedUsers] = useState([])

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  const skillOptions = useMemo(() => {
    const counts = users.reduce((acc, user) => {
      user.skills?.forEach(skill => {
        acc[skill] = (acc[skill] || 0) + 1
      })
      return acc
    }, {})

    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .map(([skill, count]) => ({ value: skill, label: `${skill} (${count})` }))
  }, [])

  const filteredUsers = useMemo(() => {
    const normalized = search.trim().toLowerCase()
    return users
      .filter(user => {
        const matchesSearch =
          !normalized ||
          user.name.toLowerCase().includes(normalized) ||
          user.email.toLowerCase().includes(normalized) ||
          user.city.toLowerCase().includes(normalized) ||
          user.country.toLowerCase().includes(normalized) ||
          user.skills?.some(skill => skill.toLowerCase().includes(normalized))

        const matchesStatus = statusFilter === 'all' || user.status === statusFilter
        const matchesSkill = skillFilter === 'all' || user.skills?.includes(skillFilter)

        return matchesSearch && matchesStatus && matchesSkill
      })
      .sort((a, b) => {
        if (sortKey === 'status') {
          if (a.status === b.status) return a.name.localeCompare(b.name)
          return a.status === 'active' ? -1 : 1
        }
        if (sortKey === 'age') {
          return a.age - b.age
        }
        if (sortKey === 'skills') {
          return (b.skills?.length || 0) - (a.skills?.length || 0)
        }
        return a.name.localeCompare(b.name)
      })
  }, [search, statusFilter, skillFilter, sortKey])

  const totalActive = users.filter(user => user.status === 'active').length
  const totalInactive = users.filter(user => user.status === 'inactive').length
  const averageAge = Math.round(users.reduce((sum, user) => sum + user.age, 0) / users.length)
  const selectedCount = selectedUsers.length
  const topSkills = skillOptions.slice(0, 4)

  const handleToggleSelect = id => {
    setSelectedUsers(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    setSelectedUsers(filteredUsers.map(user => user.id))
  }

  const handleClearSelection = () => {
    setSelectedUsers([])
  }

  return (
    <main className={`app-root ${viewMode}`}>
      <div className="background-effects" aria-hidden="true">
        <span className="bg-dot dot1" />
        <span className="bg-dot dot2" />
        <span className="bg-dot dot3" />
        <span className="bg-ring ring1" />
        <span className="bg-ring ring2" />
        <span className="bg-ring ring3" />
        <span className="bg-spark spark1" />
        <span className="bg-spark spark2" />
      </div>

      <header className="app-header">
        <div className="hero-copy">
          <div className="hero-topline">
            <span className="hero-badge">Enterprise roster</span>
            <span className="hero-badge soft">React-style dashboard</span>
          </div>
          <h1>Employee Intelligence Hub</h1>
          <p className="subtitle">
            Smart filters, list and grid views, analytics, and immersive motion for a modern people dashboard.
          </p>

          <div className="hero-pill-row">
            <span className="badge">Searchable profiles</span>
            <span className="badge">Skill filters</span>
            <span className="badge">Theme toggle</span>
            <span className="badge">Quick actions</span>
          </div>
        </div>

        <aside className="hero-panel">
          <div className="hero-stat-card">
            <strong>{users.length}</strong>
            <span>Total employees</span>
          </div>
          <div className="hero-stat-card">
            <strong>{totalActive}</strong>
            <span>Currently active</span>
          </div>
          <div className="hero-stat-card">
            <strong>{averageAge}</strong>
            <span>Average age</span>
          </div>
          <div className="hero-stat-card accent">
            <strong>{filteredUsers.length}</strong>
            <span>Profiles visible</span>
          </div>

          <div className="hero-actions-panel">
            <button className="hero-action" onClick={() => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))}>
              Theme: {theme === 'light' ? 'Light' : 'Dark'}
            </button>
            <button className="hero-secondary" onClick={() => setViewMode(prev => (prev === 'grid' ? 'list' : 'grid'))}>
              View: {viewMode === 'grid' ? 'Grid' : 'List'}
            </button>
            <button className="hero-secondary">Export data</button>
          </div>

          <div className="hero-skill-grid">
            {topSkills.map(skill => (
              <div key={skill.value} className="skill-pill-card">
                <span>{skill.value}</span>
              </div>
            ))}
          </div>
        </aside>
      </header>

      <section className="control-panel">
        <div className="control-card">
          <div className="control-row">
            <label className="input-label">Search</label>
            <input
              className="control-input"
              type="search"
              placeholder="Search names, emails, cities, or skills"
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>

          <div className="control-row">
            <label className="input-label">Status</label>
            <div className="filter-buttons large">
              {statusFilters.map(filter => (
                <button
                  key={filter.value}
                  type="button"
                  className={statusFilter === filter.value ? 'filter-chip active' : 'filter-chip'}
                  onClick={() => setStatusFilter(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-row">
            <label className="input-label">Top skill</label>
            <div className="filter-buttons large">
              <button
                type="button"
                className={skillFilter === 'all' ? 'filter-chip active' : 'filter-chip'}
                onClick={() => setSkillFilter('all')}
              >
                All
              </button>
              {skillOptions.slice(0, 4).map(option => (
                <button
                  key={option.value}
                  type="button"
                  className={skillFilter === option.value ? 'filter-chip active' : 'filter-chip'}
                  onClick={() => setSkillFilter(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="control-card summary-card">
          <div>
            <h3>Selection</h3>
            <p>{selectedCount} selected</p>
          </div>
          <div className="control-actions">
            <button className="hero-secondary" onClick={handleSelectAll}>
              Select all
            </button>
            <button className="hero-secondary" onClick={handleClearSelection}>
              Clear
            </button>
          </div>
        </div>
      </section>

      <section className="cards-heading">
        <div>
          <h2>Team roster</h2>
          <p>{filteredUsers.length} employees displayed with {skillFilter === 'all' ? 'all skills' : skillFilter}.</p>
        </div>
        <div className="sort-buttons">
          {sortOptions.map(option => (
            <button
              key={option.value}
              type="button"
              className={sortKey === option.value ? 'sort-chip active' : 'sort-chip'}
              onClick={() => setSortKey(option.value)}
            >
              Sort by {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className={`cards-grid ${viewMode}`}>
        {filteredUsers.map(user => (
          <EmployeeCard
            key={user.id}
            selected={selectedUsers.includes(user.id)}
            onSelect={handleToggleSelect}
            {...user}
          />
        ))}
      </section>
    </main>
  )
}

export default App
