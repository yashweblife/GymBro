import { BrowserRouter, Route, Routes } from "react-router-dom"
import './index.css'
import ExerciesePage from "./pages/exerciese.tsx"
import LandingPage from "./pages/landing.tsx"
import ExerciseProvider from "./stores/ExerciseProvider"
function App() {
  return (
    <ExerciseProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/exercises" element={<ExerciesePage />} />
        </Routes>
      </BrowserRouter>
    </ExerciseProvider>
  )
}

export default App
