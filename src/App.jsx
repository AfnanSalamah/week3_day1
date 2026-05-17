import './App.css'
import InfoCard from './components/InfoCard'
import { formatCourseTitle } from './utils/formatText'

function App() {
  const courseTitle = formatCourseTitle(' React Fundamentals ')
  const appName = import.meta.env.VITE_APP_NAME
  const appVersion = import.meta.env.VITE_APP_VERSION

  return (
    <main className="app-container">
      <section className="hero-card">
        <p className="eyebrow">{courseTitle}</p>
        <h1>Setting Up React with Vite</h1>
        <p>
          This project is running successfully. We are now ready to build React
          components, manage data, and create interactive user interfaces.
        </p>

        <div className="project-meta">
          <span>App: {appName}</span>
          <span>Version: {appVersion}</span>
        </div>

        <div className="card-grid">
          <InfoCard
            title="Fast Development"
            description="Vite gives us a fast development server with quick updates while we code."
          />

          <InfoCard
            title="Reusable Structure"
            description="React lets us split the UI into small components that are easier to manage."
          />
        </div>
      </section>
    </main>
  )
}

export default App