import React, { useEffect } from 'react';
import Header from './HeaderComponent';
import Home from './HomeComponent';
import MessList from './mess/MessListComponent';
import ContactComponent from './ContactComponent';
import Footer from './FooterComponent';
import SignUp from '../components/accounts/RegistrationComponent';
import { Switch, Route, Redirect, withRouter } from 'react-router-dom';
import { connect } from "react-redux";
import SignInPage from './accounts/LoginPageComponent';
import CreateMessForm from '../components/mess/CreateMessForm';
import CreateMess from './mess/CreateMess';
import BlogList from './blog/BlogList';
import MyMessList from './mess/MyMessList';
import axios from 'axios';
import BlogDetails from './blog/BlogDetails';

const mapStateToProps = (state) => {
    return {
        login: state.login
    }
}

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
            <div>
                <Header />
                <Switch>
                    <Route exact path="/" component={HomePage} />
                    <Route exact path="/mess/list/" component={MessList} />
                    <Route exact path="/add-pg-mess/" component={CreateMess} />
                    <Route path="/add-pg-mess/:mess_id/" component={CreateMessForm} />
                    <Route path="/my-mess-list/" component={MyMessList} />
                    <Route exact path="/login/" component={SignInPage} />         
                    <Route exact path="/register/" component={() => <SignUp type={2} url="/login/" />} />                   
                    <Route exact path="/forgot-password/" component={() => <SignUp type={3} url="/login/" />} />                   
                    <Route exact path="contactus/" component={ContactComponent} />
                    <Route exact path="/blogs/" component={BlogList} />
                    <Route path="/blogs/:slug/" component={BlogDetails} />
                    {/* <Route exact path="/mess/list/" /> */}
                    <Redirect to="/" />
                </Switch>
                <Footer />
            </div>
    );
}

export default withRouter(connect(mapStateToProps)(Main));
