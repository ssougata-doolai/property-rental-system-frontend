import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from "react-redux";
import { fetchMyMesses } from '../../redux/mess/ActionCreators';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import { Card } from 'reactstrap';
import MobileStepper from '@material-ui/core/MobileStepper';
import Button from '@material-ui/core/Button';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import TextField from '@material-ui/core/TextField';
import MenuItem from '@material-ui/core/MenuItem';
import { Divider } from '@material-ui/core';
import { Modal, ModalHeader, ModalBody } from 'reactstrap';
import axiosInstance from '../../authentication/axios';
import {baseUrl} from '../../authentication/axios';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';

const filterType = [
    {
      value: '1',
      label: 'All mess',
    },
    {
      value: '2',
      label: 'Not completed',
    },
    {
      value: '3',
      label: 'Completed but not yet approved',
    },
    {
        value: '4',
        label: 'Completed and approved',
    },
];
const useStyles = makeStyles((theme) => ({
    root: {
        maxWidth: 400,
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
        maxWidth: 400,
        overflow: 'hidden',
        display: 'block',
        width: '100%',
    },
}));
  
const mapStateToProps = (state) => {
    return {
        myMesses: state.myMesses
    }
}

const mapDispatchToProps = (dispatch) => ({
    fetchMyMesses: () => { dispatch(fetchMyMesses()) }
})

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

    return (
        <div className={classes.root}>
            { maxSteps !== 0 ?
            <img
                className={classes.img}
                src={imagesList[activeStep].image}
                alt={imagesList[activeStep].type}
            />
            :
            ''
            }
            <MobileStepper
                steps={maxSteps}
                position="static"
                variant="text"
                activeStep={activeStep}
                nextButton={
                    <Button size="small" onClick={handleNext} disabled={activeStep >= maxSteps - 1}>
                        Next
                        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
                    </Button>
                }
                backButton={
                    <Button size="small" onClick={handleBack} disabled={activeStep === 0}>
                        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
                        Back
                    </Button>
                }
            />
        </div>
    );
}

function RenderMessItem({ mess }) {
    const [isModalOpen, setModal] = useState(false);
    const history = useHistory();
    const toggleModal = () => {
        setModal(!isModalOpen);
    }
    const handleEdit = () => {
        history.push(`/add-pg-mess/${mess.mess_id}`)
    }

    const handleDeleteMess = () => {
        console.log(mess);
        axiosInstance
            .delete(`${baseUrl}mess/delete/${mess.mess_id}`)
            .then((response) =>{
                if(response.statusText === 'OK'){
                    console.log(response.data);
                    var deletedDiv = document.getElementById(`${mess.mess_id}`);                                        
                    // console.log(deletedDiv);
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                var errmess = new Error(error.message);
                throw errmess;   
            })
            .catch((error) => {
                console.log(error.message);
            });
    }

    return (
        <React.Fragment>
            <Modal isOpen={isModalOpen} onToggle={toggleModal}>
                <ModalHeader toggle={toggleModal} style={{ textAlign: 'right' }} />
                <ModalBody>
                    Are you sure to delete this pg?
                    <div className="row">
                        <div className="col-12 col-sm-6">
                            <button className="btn btn-primary btn-lg btn-block" onClick={toggleModal}>No, cancel</button>
                        </div>
                        <div className="col-12 col-sm-6">
                            <button className="btn btn-danger btn-lg btn-block" onClick={handleDeleteMess}>Yes, Delete</button>  
                        </div>
                    </div>
                </ModalBody>
            </Modal>   
            <div className="col-md-4">
                <Card>
                    {/* <CardImg src="/" alt="hjk" /> */}
                    {/* <CardBody> */}
                        <ImagesList images={mess.images} />
                    {/* </CardBody> */}
                </Card>
            </div>
            <div className="col">
                <div className="row">
                    <div className="col-md-4">
                        Expected rent per person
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
                       {mess.address ? `${mess.address.area}, ${mess.address.street}, ${mess.address.state}` : 'Undefined'}
                    </Card>                
                    </div>
                </div>
                <div className="row">
                    <div className="col-12 col-sm-6">
                        <button className="btn btn-primary btn-lg btn-block" onClick={handleEdit}>Edit</button>
                    </div>
                    <div className="col-12 col-sm-6">
                        <button className="btn btn-danger btn-lg btn-block" onClick={toggleModal}>Delete</button>  
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
}

function MyMessList({ myMesses, fetchMyMesses }) {
    const [newList, setNewList] = useState(myMesses.messes);
    const [type, setType] = useState('1');

    const handleChange = (event) => {
        setType(event.target.value);
        if(event.target.value === '1') {
            const filterMess = myMesses.messes
            setNewList(filterMess);
        }
        if(event.target.value === '2') {
            const filterMess = myMesses.messes.filter((mess) => mess.available === false);
            setNewList(filterMess);
        }
        if(event.target.value === '3') {
            const filterMess = myMesses.messes.filter((mess) => mess.available === true && mess.active === false);
            setNewList(filterMess);
        }
        if(event.target.value === '4') {
            const filterMess = myMesses.messes.filter((mess) => mess.available === true && mess.active === true);
            setNewList(filterMess);
        }
    }

    useEffect(() => {
        fetchMyMesses();
    }, []);
    
    if (myMesses.isLoading === true) {
        return (
            <div>Loding...</div>
        );
    }
    else if (myMesses.errMess) {
        return (
            <div>
                {myMesses.errMess}
            </div>
        );
    }
    else {
        const list = newList.map((mess) => {
            return (
                <div className="card" style={{ padding: '10px' }}>
                    <div id={mess.mess_id} key={mess.mess_id} className="row" style={{ marginTop: '10px', marginBottom: '10px' }}>
                        <RenderMessItem mess={mess} />
                    </div>
                </div>
            )
        });
        return (
            <div className="container">
                <div className="list-div">
                    <div className="row">
                        <div className="col-12 col-md-8">
                            {list}
                        </div>
                        <div className="col">
                            <form>
                            <TextField
                                id="type"
                                name="type"
                                select
                                fullWidth
                                label="Select list type"
                                value={type}
                                onChange={handleChange}
                                // helperText="Please select your currency"
                                variant="outlined"
                            >
                                {filterType.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        );
    }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MyMessList));