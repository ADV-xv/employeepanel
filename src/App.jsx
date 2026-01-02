import { useState } from 'react'
import './App.css'
import users from './components/employee_data.json'
import EmployeeCard from './components/EmployeeCard.jsx'

function App() {
  const [count] = useState(0)

  return (
    <main className="app-root">
      <header className="app-header">
        <h1>Employees</h1>
        
      </header>

      <section className="cards-grid">
        {users.map(user => (
          <EmployeeCard key={user.id} {...user} />
        ))}
      </section>
    </main>
  )
}

export default App
