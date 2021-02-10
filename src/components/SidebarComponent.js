import React, { Component, useEffect } from 'react';
import { slide as Menu } from 'react-burger-menu';
import { NavLink } from 'react-router-dom';

function Sidebar() {
    
    return(
        <div id="navbarButton">
        <Menu>
            <NavLink className="menu-item" to="/">
                <span className="fa fa-home"></span> Home
            </NavLink>
            <NavLink className="menu-item" to="/mess">
                View all mess
            </NavLink>
            <NavLink className="menu-item" to="/pizzas">
                Pizzas
            </NavLink>
            <NavLink className="menu-item" to="/contactus">
                Contact Us
            </NavLink>
        </Menu>
        </div>
    );
}

export default Sidebar;