
import react from "react";
import './Nav.scss'
import { Link, NavLink } from "react-router-dom";

class Nav extends react.Component {
    render() {
        return (
            <div className="topnav">
                <NavLink to="/"
                    className={({ isActive }) => (isActive ? "active" : "")}>
                    Home
                </NavLink>
                <NavLink to="/todo" className={(nav => nav.isActive ? "active" : "")}>
                    Todos
                </NavLink>
                <NavLink to="/about" className={(nav => nav.isActive ? "active" : "")}>
                    About
                </NavLink>
                <NavLink to="/user" className={(nav => nav.isActive ? "active" : "")}>
                    Users
                </NavLink>

                {/* <a class="active" href="/">Home</a>
                <a href="/todo">Todos</a>
                <a href="/about">About</a> */}
                {/* <NavLink to="/" className={(nav) => nav.isActive ? "active-link" : ""}>Home</NavLink>
                <NavLink to="/todos" className={(nav) => nav.isActive ? "active-link" : ""}>Todos</NavLink>
                <NavLink to="/about" className={(nav) => nav.isActive ? "active-link" : ""}>About</NavLink> */}
            </div>
        )
    }
}

export default Nav;