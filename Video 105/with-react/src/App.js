// import logo from './logo.svg';
import "./App.css"
import { useState } from 'react';
import Navbar from "./components/navbar";
import Footer  from "./components/footer";

// In my code, I was importing footer in lowercase, but in JSX, component names should start with uppercase, so it should be Footer

function App() {
  const [value, setValue] = useState(0)
  return (
    <div className="App">
      <Navbar logoText="Sameer Rahangdale"/>
      {/* Hii Sam D2 */}
      <div className="value">value</div> {/*This will give value as text like value*/}
      <div className="value">{value}</div> {/*This will give value as variable of JavaScript, curly brackets are used to write js in reaxt {} */}
      {/* <button onClick={() => { setValue(18) }}>Click me</button> */}
      <button onClick={() => { setValue(value + 1) }}>Click me</button>
      <Footer/>
    </div>
  );
}

export default App;
