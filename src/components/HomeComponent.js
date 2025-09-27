import React from 'react';
import SearchBar from './SearchbarComponent';
import CreateAdDiv from '../components/home/CreateAdDiv';
import AboutUsDiv from '../components/home/AboutUsDiv';
import WhyChooseUsDiv from '../components/home/WhyChooseUsDiv';
import BlogsDiv from '../components/home/BlogsDiv';
import Infos from '../components/home/Info';
import { Jumbotron } from 'reactstrap';
import SliderDiv from './home/SliderDiv';

function ThirdDiv(props) {
    return(
        <div className="third-div">
            <div className="" style={{marginLeft: '5%', marginRight: '5%'}}>
                <div className="row">
                    <div className="col-12 col-md-6">
                        <SliderDiv />
                    </div>
                    <div className="col-12 col-md-6" style={{ color: 'whitesmoke' }}>
                        <div className="div-item">
                            <h5>You can find here all types of rooms with affordable price.
                                    Demanding pg room in Kolkata is increasing day by day. Since Kolkata is the main city of eastern India for education and jobs. So it is the favourite destination for many students and service employees. There are many options available where they can accommodate such as hostels, hotels etc. Fortunately Kolkata is one such place where paying guest service is available. To solve room rent problem Apka Room has started journey to fulfil demands for quality and affordable accommodation.
                            </h5>
                       </div>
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
            {/* <Jumbotron> */}
                <div className="container">
                <div style={ width < breakpoint ? { padding: '10px', backgroundColor: '#f14486ad' } : { padding: '20px', backgroundColor: '#f14486ad' }}>
                {/* <div className="div-item"> */}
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
            <Infos />
        </React.Fragment>
    );
}

export default Home;
