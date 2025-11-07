import { useState } from 'react'
import './App.css'
import useStore from './store/useStore'

function NameInput() {
  const [inputValue, setInputValue] = useState('')
  const setUsername = useStore((state) => state.setUsername)

  const handleSubmit = (e) => {
    e.preventDefault()
    setUsername(inputValue)
    setInputValue('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input

        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter your name"
      />
      <button type="submit">Set Name</button>
    </form>
  )
}

function DisplayName() {
  const username = useStore((state) => state.username)
  return <h2>Current username: {username || 'Not set'}</h2>
}

function App() {
  return (
    <div className="app">
      <h1>Zustand State Management</h1>
      <NameInput />
      <DisplayName />
    </div>
  )
}

export default App