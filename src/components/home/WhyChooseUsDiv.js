import React from 'react';
import { Link } from 'react-router-dom';

function WhyChooseUsDiv() {
    return(
        <div className="container">
            <div className="divider"><span></span><span>Why Choose Us</span><span></span></div>
            <div className="whyChooseUs-div">
                <div className="row" style={{ textAlign: 'center' }}>
                    <div className="col-12 col-md-3">
                        <div className="div-item">
                        <i class="fa fa-search fa-3x" aria-hidden="true"></i>
                        <h4 style={{ marginTop: '5%' }}>Easy to find Rooms</h4>
                        </div>
                    </div>
                    <div className="col-12 col-md-3">
                        <div className="div-item">
                        <i class="fa fa-long-arrow-down fa-3x" aria-hidden="true"></i>
                        <h4 style={{ marginTop: '5%' }}>Low Brokery charges</h4>
                        </div>
                    </div>
                    <div className="col-12 col-md-3">
                        <div className="div-item">
                        <i class="fa fa-check fa-3x" aria-hidden="true"></i>
                        <h4 style={{ marginTop: '5%' }}>We assure you to get the best room</h4>
                        </div>
                    </div>
                    <div className="col-12 col-md-3">
                        <div className="div-item">
                        {/* <i class="fa fa-newspaper" aria-hidden="true"></i> */}
                        <i class="fa fa-pencil-square-o fa-3x" aria-hidden="true"></i>
                        <h4 style={{ marginTop: '5%' }}>Our paper helps</h4>
                        </div>
                    </div>
                </div>
            </div>                
        </div>
    )
}

export default WhyChooseUsDiv;