import { useState } from 'react'
import './App.css'
import Header from './Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Textform2 from './Textform2'
import Alert from './Alert'
import About from './About'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  const greenMode = () => {
    if (mode === 'light') {
      setMode('success')
      document.body.style.backgroundColor = "lightgreen";
      showAlert("Green Mode has been enabled", "light")
    } else {
      setMode('light');
      document.body.style.backgroundColor = "white"
      showAlert("Light Mode has been enabled", "warning")
    }
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark')
      document.body.style.background = 'grey';
      showAlert("Dark mode has been enabled", "success")
      document.title = "Text Utils {Dark-Mode}"
    } else {
      setMode('light')
      document.body.style.backgroundColor = "white"
      showAlert("Light mode has been enabled", "warning")
      document.title = "Text Utils {Light-Mode}"
    }
  }

  return (
    <Router>
      <Header mode={mode} toggleMode={toggleMode} greenMode={greenMode} />
      <strong><Alert alert={alert} /></strong>
      <div className="container my-4">
        <Routes>
          <Route path="/about" element={<About />} />
          <Route
            path="/"
            element={<Textform2 mode={mode} showAlert={showAlert} heading="Analizing the text" />}
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App;
