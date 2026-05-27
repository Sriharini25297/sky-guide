import Main from './components/Main'
import Day from './components/Day'
import Night from './components/Night'
import Details from './components/Details'
import { Routes, Route } from "react-router-dom";
function App(){
  return(
    <Routes>
      <Route path = "/" element = {<Main />} />
      <Route path = "/day" element = {<Day />} />
      <Route path = "/night" element = {<Night />} />
      <Route path = "/details" element = {<Details />} />
    </Routes>
  )
}

export default App;
