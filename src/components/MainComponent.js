import React, { Component, useEffect } from 'react';
import Header from './HeaderComponent';
import Home from './HomeComponent';
import MessList from './mess/MessListComponent';
import ContactComponent from './ContactComponent';
import Footer from './FooterComponent';
import SearchBar from './SearchbarComponent';
import { BrowserRouter } from 'react-router-dom';
import { Switch, Route, Redirect, withRouter } from 'react-router-dom';
import { connect } from "react-redux";

const HomePage = () => {
    return(
        <Home />
    );
}

const Main = () => {

    useEffect(() => {
        var lastScrollTop = 0;
        window.addEventListener("scroll", function(){
        var st = window.pageYOffset || document.documentElement.scrollTop; 
        if (st > lastScrollTop){
            document.getElementsByClassName("bm-burger-button")[0].style.opacity = ".2";
        } else {
            document.getElementsByClassName("bm-burger-button")[0].style.opacity = "1";
        }
        lastScrollTop = st <= 0 ? 0 : st;
        }, false);
    })
    
    return(
        <BrowserRouter>
            <div>
                <Header />
                <Switch>
                    <Route path="/home" component={HomePage} />
                    <Route exact path="/mess" component={MessList} />            
                    <Route exact path="/contactus" component={ContactComponent} />
                    <Redirect to="/home" />
                </Switch>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default Main;
