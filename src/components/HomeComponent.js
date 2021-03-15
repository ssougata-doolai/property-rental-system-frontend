import React from 'react';
import SearchBar from './SearchbarComponent';
import CreateAdDiv from '../components/home/CreateAdDiv';
import AboutUsDiv from '../components/home/AboutUsDiv';
import WhyChooseUsDiv from '../components/home/WhyChooseUsDiv';
import BlogsDiv from '../components/home/BlogsDiv';
import { Jumbotron } from 'reactstrap';
import SliderDiv from './home/SliderDiv';

function ThirdDiv(props) {
    return(
        <div className="third-div">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-6">
                        <SliderDiv />
                    </div>
                    <div className="col-12 col-md-6" style={{ color: 'whitesmoke' }}>
                       <h4>You can find here all types of rooms with affordable price.</h4>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Home() {
    const width = window.innerWidth;
    const breakpoint = 620;
    
    // useEffect(() => {
    //     // window.onscroll = function() {myFunction()};
    //     var header = document.getElementById("floating_search_box");
    //     var sticky = header.offsetTop;
    //     function myFunction() {
    //         if (window.pageYOffset > sticky) {
    //             header.classList.add("sticky");
    //             // header.style.top = "15%";
    //         } else {
    //             header.classList.remove("sticky");
    //         }
    //     } 
    // })

    return(
        <React.Fragment>
            <Jumbotron style={{ backgroundImage: `url("/assets/images/home.jpg")` }}>                                    
                {/* <div className="dummy">
                </div> */}
                <div className="container">
                <div style={ width < breakpoint ? { padding: '10px', backgroundColor: '#f14486ad' } : { padding: '20px', backgroundColor: '#f14486ad' }}>
                    <div className="row row-header">
                        <div className="col-md-12">
                            <h3><b>Apka room</b></h3>
                            <p><b>This is where india find rooms. You can fine here all typeso of room, can freely post rooms.</b></p>
                        </div>
                    </div>                                
                    <SearchBar />
                    </div>
                </div>
            </Jumbotron>   
            <CreateAdDiv />
            <ThirdDiv />
            <WhyChooseUsDiv />
            <AboutUsDiv /> 
            <div style={{paddingBlockEnd: '2%'}}>
                <BlogsDiv />
            </div>
        </React.Fragment>
    );
}

export default Home;
