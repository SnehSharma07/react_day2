import './App.css'
import Counter from './Counter'
import Toggles from './Toggle'
import ColourPicker from './ColourPicker'
import TodoList from './TodoList'
import RegisterForm from './RegisterForm'
import SectionHead from './SectionHeader'

export default function App() {
  return (
    <>
      <div className="app">
        <div className="page-hero">
          <div className="hero-eyebrow">React Workshop</div>
          <h1 className="hero-title">useState in Practice</h1>
          <p className="hero-sub">
            Five interactive components demonstrating state management,<br />
            plus a full form with validation and live state preview.
          </p>
        </div>

        <SectionHead num="A" title="useState examples" />
        <div className="cards-grid">
          <Counter />
          <Toggles />
          <ColourPicker />
          <TodoList />
        </div>

        <SectionHead num="B" title="Form handling with validation" />
        <RegisterForm />
      </div>
    </>
  );
}