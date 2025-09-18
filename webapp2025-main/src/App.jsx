import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bmi from './Bmi.jsx'
import Hello from './Hello.jsx'
import About from './About.jsx'
import List from './List.jsx'

import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'

function App() {
  return (
  <>
  <BrowserRouter>
    <div>
    <h1>Welcome to My website</h1>
    <ul>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/bmi">BMI Calculator</Link></li>
      <li><Link to="/hello">Hello</Link></li>
      <li><Link to="/hello?name=sidthiphak&surname=jaisangad">Hello</Link></li>
      <li><Link to="/about">About</Link></li>
    </ul>
    </div>
    <Routes>
      <Route path="/" element={<List/>}/>
      <Route path="/bmi" element={<Bmi/>}/>
      <Route path="/hello" element={<Hello/>}/>
      <Route path="/hello/:n" element={<Hello/>}/>
      <Route path="/hello/:n/:m" element={<Hello/>}/>
      <Route path="/about" element={<About/>}/>
    </Routes>
    </BrowserRouter>
    <h1>Footer</h1>
  </>
  );
}

export default App
