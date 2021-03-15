import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Stepper from '@material-ui/core/Stepper';
import Step from '@material-ui/core/Step';
import StepLabel from '@material-ui/core/StepLabel';
import StepContent from '@material-ui/core/StepContent';
import MessAddressForm from './MessAddressForm';
import MessImagesForm from "./MessImagesForm";
import MessDetailsForm from "./MessDetailsForm";
import MessAmenitiesForm from './MessAmenitiesForm';
import MessRoomForm from './MessRoomForm';

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
    },
    button: {
        marginTop: theme.spacing(1),
        marginRight: theme.spacing(1),
    },
    actionsContainer: {
        marginBottom: theme.spacing(2),
    },
    resetContainer: {
        padding: theme.spacing(3),
    },
}));

function getSteps() {
    return ['Rent details', 'Address details', 'PG images', 'PG details', 'PG amenities'];
}

function StepContentComp(props) {
    switch (props.index) {
        case 0:
            return(
                <MessRoomForm
                    mess_id={props.mess_id} 
                    handleBack={props.handleBack} 
                    handleNext={props.handleNext} 
                />
            );
        case 1:
            return(
                <MessAddressForm 
                    mess_id={props.mess_id} 
                    handleBack={props.handleBack} 
                    handleNext={props.handleNext} 
                />
            );
        case 2:
            return (
                <MessImagesForm 
                    mess_id={props.mess_id} 
                    handleBack={props.handleBack} 
                    handleNext={props.handleNext} 
                />
            );
        case 3:
            return (
                <MessDetailsForm 
                    mess_id={props.mess_id} 
                    handleBack={props.handleBack} 
                    handleNext={props.handleNext} 
                />
            );
        case 4: 
            return (
                <MessAmenitiesForm 
                    mess_id={props.mess_id} 
                    handleBack={props.handleBack} 
                    handleNext={props.handleNext} 
                />
            );
        default:
            return (<div></div>)
    }
}

export default function CreateMessForm(props) {
    const classes = useStyles();
    const [activeStep, setActiveStep] = React.useState(0);
    const steps = getSteps();
    const { mess_id } = props.match.params;

    // useEffect(() => {
    //     console.log(mess_id);
    // })

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };
    
    return (
        <div className="container">
            <div className={classes.root}>
                <div style={{ textAlign: "right", marginTop: '5px'}}>
                    <button className="btn btn-danger">Delete</button>
                </div>
                <Stepper activeStep={activeStep} orientation="vertical">
                    {steps.map((label, index) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                            <StepContent>
                                {/* <Typography>{getStepContent(index)}</Typography> */}
                                <StepContentComp 
                                    index={index}
                                    mess_id={mess_id}
                                    handleBack={handleBack}
                                    handleNext={handleNext}
                                />
                            </StepContent>
                        </Step>
                    ))}
                </Stepper>
            </div>
        </div>
    );
}
