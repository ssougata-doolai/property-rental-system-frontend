import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Card } from 'reactstrap';
import { fetchMesses } from '../../redux/mess/ActionCreators';
import { connect } from "react-redux";
import * as QueryString from 'query-string';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import MobileStepper from '@material-ui/core/MobileStepper';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import { Divider } from '@material-ui/core';
import Skeleton from '@material-ui/lab/Skeleton';

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            margin: theme.spacing(1),
            // width: 200,
        },
        flexGrow: 1,
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        height: 50,
        paddingLeft: theme.spacing(4),
        backgroundColor: theme.palette.background.default,
    },
    img: {
        height: 255,
        display: 'block',
        maxWidth: 400,
        overflow: 'hidden',
        width: '100%',
    },
}));

function ImagesList({ images }) {
    const imagesList = images;
    const classes = useStyles();
    const theme = useTheme();
    const [activeStep, setActiveStep] = useState(0);
    const maxSteps = imagesList.length;

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleStepChange = (step) => {
        setActiveStep(step);
    };

    return (
        <div className={classes.root}>
            {/* <Paper square elevation={0} className={classes.header}>
                <Typography></Typography>
            </Paper> */}
            <AutoPlaySwipeableViews
                axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                index={activeStep}
                onChangeIndex={handleStepChange}
                enableMouseEvents
            >
                {imagesList.map((step, index) => (
                    <div key={step.image_id}>
                        {Math.abs(activeStep - index) <= 2 ? (
                            <img className={classes.img} src={step.image} alt={step.type} />
                        ) : null}
                    </div>
                ))}
            </AutoPlaySwipeableViews>
            <MobileStepper
                steps={maxSteps}
                position="static"
                variant="text"
                activeStep={activeStep}
                nextButton={
                    <Button size="small" onClick={handleNext} disabled={activeStep === maxSteps - 1}>
                        Next
            {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
                    </Button>
                }
                backButton={
                    <Button size="small" onClick={handleBack} disabled={activeStep === 0}>
                        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
            Prev
          </Button>
                }
            />
        </div>
    );
}

const mapStateToProps = (state) => {
    return {
        messes: state.messes
    }
}

const mapDispatchToProps = (dispatch) => ({
    fetchMesses: (query) => { dispatch(fetchMesses(query)) }
})

function RenderMessItem({ mess }) {
    return (
        <React.Fragment>
            <div className="col-md-4">
                <Card>
                    {/* <CardImg src="/" alt="hjk" /> */}
                    {/* <CardBody> */}
                        <ImagesList images={mess.images} />
                    {/* </CardBody> */}
                </Card>
            </div>
            <div className="col-12 col-md-8">
                <div className="row">
                    <div className="col-md-4">
                        <b>Expected rent per person</b>
                        <Divider />
                        {mess.rooms[0] ?
                            mess.rooms[0].expected_rent_per_person
                        :
                            'Undefined'
                        }
                    </div>
                    <div className="col-md-4">
                    Expected deposite per person
                        <Divider />
                        {mess.rooms[0] ?
                            mess.rooms[0].expected_deposit_per_person
                        :
                            'Undefined'
                        }
                    </div>
                    <div className="col-md-4">
                    Person per room
                        <Divider />
                        {mess.rooms[0] ?
                            mess.rooms[0].persons_per_room
                        :
                            'Undefined'
                        }
                    </div>
                </div>
                <Divider style={{margin: '3%'}} />
                <div className="row">
                    <div className="col-md-6">
                        Food included
                        <Divider />
                        {mess.details !== null ?
                            mess.details.food_included ?
                            'Yes'
                            :
                            'No'
                        :
                            'Undefined'
                        }
                    </div>
                    <div className="col-md-6">
                        Available from
                        <Divider />
                        {mess.details !== null ?
                            mess.details.available_from 
                        :
                            'Undefined'
                        }
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-12">
                    <Card style={{margin: '5px', padding: '5px'}}>
                        Address:
                        <Divider />
                       {mess.address ? `${mess.address.area}, ${mess.address.city}, ${mess.address.state}` : 'Undefined'}
                    </Card>                
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-8">
                    <a className="btn btn-primary btn-lg btn-block">Book now</a>
                    </div>
                    <div className="col"></div>
                </div>
            </div>
        </React.Fragment>
    );
}

function MessList({ messes, fetchMesses }) {
    const classes = useStyles();
    const location = useLocation();
    const params = QueryString.parse(location.search);
    const [data, setInputData] = useState({
        area: ''
    })
    const list = messes.messes.map((mess) => {
        return (
            <div className="card" style={{ padding: '10px' }}>
                <div key={mess.id} className="row" style={{ marginTop: '10px', marginBottom: '10px' }}>
                    <RenderMessItem mess={mess} />
                </div>
            </div>
        )
    });

    const handleInputChange = (event) => {
        setInputData({
            ...data,
            [event.target.name]: event.target.value
        })
    }

    const handleSearchFormSubmit = (event) => {
        event.preventDefault();
    }

    useEffect(() => {
        setInputData({
            ...data,
            area: params.area
        })
        fetchMesses(location.search);
        console.log(params.area);
    }, [])

    if (messes.isLoading === true) {
        return (
            <div style={{padding: '2%'}}>
            <div className="container">
                <div className="row">
                    <div className="col col-md-3 d-none d-md-block">
                        {/* <Skeleton variant="rect" height={118} /> */}
                    </div>
                    <div className="col-md-9">
                        <Skeleton variant="rect" height={118} />
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-3 d-none d-md-block">
                        {/* <Skeleton variant="rect" height={118} /> */}
                    </div>
                    <div className="col-md-9">
                        <Skeleton variant="rect" height={118} />
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-3 d-none d-md-block">
                        {/* <Skeleton variant="rect" height={118} /> */}
                    </div>
                    <div className="col-md-9">
                        <Skeleton variant="rect" height={118} />
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-3 d-none d-md-block">
                        {/* <Skeleton variant="rect" height={118} /> */}
                    </div>
                    <div className="col-md-9">
                        <Skeleton variant="rect" height={118} />
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-3 d-none d-md-block">
                        {/* <Skeleton variant="rect" height={118} /> */}
                    </div>
                    <div className="col-md-9">
                        <Skeleton variant="rect" height={118} />
                    </div>
                </div>
            </div>
            </div>
        );
    }
    else if (messes.errMess) {
        return (
            <div style={{padding: '2%'}}>
                {messes.errMess}
            </div>
        );
    }
    else {
        console.log(messes);
        return (
            <div className="container">
                <div className="list-div">
                    <div className="row">
                        <div className="col col-md-3 d-none d-md-block">
                            <div className="card" >
                                <form className={classes.root} onSubmit={handleSearchFormSubmit}>
                                    <TextField
                                        id="area"
                                        name="area"
                                        label="Area"
                                        fullWidth
                                        required
                                        variant="outlined"
                                        value={data.area}
                                        onChange={handleInputChange}
                                    />
                                    <button type="submit" className="btn btn-success">Search</button>
                                </form>
                                <form>
                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            <TextField                                                
                                                name="min_price"
                                                label="Min Price"
                                                fullWidth
                                                required
                                                variant="outlined"
                                                // value={data.area}
                                                // onChange={handleInputChange}
                                            />      
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <TextField                                                
                                                name="max_price"
                                                label="Max Price"
                                                fullWidth
                                                required
                                                variant="outlined"
                                                // value={data.area}
                                                // onChange={handleInputChange}
                                            />      
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-9">
                            {list}
                        </div>
                    </div>
                </div>

            </div>

        );
    }

}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MessList));
// export default MessList;