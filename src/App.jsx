//import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from "./components/pages/Home"
import MovieDetails from "./components/pages/MovieDetails"
import SearchPage from './components/SearchPage'
import MyList from './components/MyList'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/movie/:id' element={<MovieDetails />}/>
        <Route path='/buscar' element={<SearchPage />}/>
        <Route path='/my-list' element={<MyList />}/>
      </Routes>
    </Router>
     
  )
}

export default App
