import logo from './logo.svg';
import './App.scss';
import MyComponent from './Example/MyComponent';
import ListTodo from './Todos/ListTodo';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from './Nav/Nav';
import Home from './Example/Home';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import ListUser from './User/ListUser';
import DetailUser from './User/DetailUser';

function App() {
  return (
    <Router>

      <div className="App">

        <header className="App-header">
          <Nav />
          <img src={logo} className="App-logo" alt="logo" />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/todo" element={<ListTodo />} />
            <Route path="/about" element={<MyComponent />} />
            <Route path="/user" element={<ListUser />} />
            <Route path="/user/:id" element={<DetailUser />} />
          </Routes>

        </header>
        <ToastContainer
          position="top-right"
          autoClose={3000}
        />
      </div>
    </Router>

  );
}

export default App;
