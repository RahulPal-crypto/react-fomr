import Form from "./components/form/Form";
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Card from "./components/card/Card";
function App () {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Form />} />
      <Route path="/" element={<Card />} />
    </Routes>
     
     
    </BrowserRouter>
  )
}
export default App;