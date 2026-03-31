import React from 'react';
import './App.css';
import RegisterUser from "./components/RegisterUser";

let App:React.FC = ({}) => {
  return (
<React.Fragment>
  <nav className="navbar navbar-expand-lg navbar-light text-bg-info">
    <div className="container">
      <div className="navbar-header">
        <h1 className="text-center"><i className="fa fa-regular fa-house fa-light  text-white"></i>React Redux - Form Binding</h1>
      </div>
    </div>
  </nav>
  <RegisterUser/>
</React.Fragment>

  );
}

export default App;
