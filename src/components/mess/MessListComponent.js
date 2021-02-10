import React from 'react';
import { Card, CardImg, CardText, CardBody, CardTitle, CardSubtitle } from 'reactstrap';

function RenderMessItem() {
    return(
        <React.Fragment>
            <div className="col-md-3">
                <Card>
                    <CardImg src="/" alt="hjk" />
                    <CardBody>
                        <CardTitle>hiosd</CardTitle>        
                        <CardText>Foe sdkl sdl;aowdm asdk;l</CardText>
                    </CardBody>
                </Card>
            </div>
            <div className="col">
                <div className="row">
                    <div className="col-md-4">
                        asdads
                    </div>
                    <div className="col-md-4">
                        asdasdsv
                    </div>
                    <div className="col-md-4">
                        sdfdsfd
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
}

function MessList() {
    // const list = props.messes.messes.map((mess) => {
    //     return (
    //         <div key="" className="row">
    //             <RenderMessItem dish={dish} />
    //         </div>
    //     )
    // });

    return(
        <div className="container">
            <div className="list-div">
                <div className="card">
                    <div className="row" style={{padding: '20px'}}>
                        <RenderMessItem />
                    </div>
                    <div className="row" style={{padding: '20px'}}>
                        <RenderMessItem />
                    </div>
                </div>
            </div>                
        </div>

    );
}

export default MessList;