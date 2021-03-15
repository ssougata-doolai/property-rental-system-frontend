import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import Box from '@material-ui/core/Box';
import AddLocationIcon from '@material-ui/icons/AddLocation';
import ImageIcon from '@material-ui/icons/Image';
import { Control, Form, Errors } from 'react-redux-form';
import { Button, Label, Col, Row } from 'reactstrap';
import MessAddressForm from './MessAddressForm';
import MessDetailsForm from './MessDetailsForm';
import MessImagesForm from './MessImagesForm';

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box p={3}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired,
};

function a11yProps(index) {
    return {
        id: `vertical-tab-${index}`,
        'aria-controls': `vertical-tabpanel-${index}`,
    };
}

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        backgroundColor: theme.palette.background.paper,
        display: 'flex',
        // height: 224,
    },
    tabs: {
        borderRight: `1px solid ${theme.palette.divider}`,
    },
}));

export default function CreateMessForm(props) {
    const classes = useStyles();
    const [value, setValue] = useState(0);
    const [mess_id, setMessId] = useState('');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    useEffect(() => {
        const { mess_id } = props.match.params;
        setMessId(mess_id);
        console.log(mess_id);
    }, []);    
    return (
        <div className="container">
            <div className={classes.root} style={{ marginTop: '60px', marginBottom: '35px', padding: '10px' }}>
                <Tabs
                    orientation="vertical"
                    variant="scrollable"
                    value={value}
                    // onChange={handleChange}
                    aria-label="Vertical tabs example"
                    className={classes.tabs}
                >
                    <Tab label="Item One" {...a11yProps(0)} style={{ padding: '20px'}} />
                    <Tab label={<AddLocationIcon />} {...a11yProps(1)} style={{ padding: '20px'}} ></Tab>
                    <Tab label="Item Three" {...a11yProps(2)} style={{ padding: '20px'}} />
                    <Tab label={<ImageIcon />} {...a11yProps(3)} style={{ padding: '20px'}} />
                </Tabs>
                <div className="container">
                <TabPanel value={value} index={0}>                    
                        <Form model="feedback" method="post">
                            <Row className="form-group">
                                <Label htmlFor="firstname" md={2}>First Name</Label>
                                <Col md={10}>
                                    <Control.text model=".firstname" id="firstname" name="firstname" placeholder="First Name" className="form-control"                                 
                                    />
                                    <Errors
                                        className="text-danger"
                                        model=".firstname"
                                        show="touched"
                                        messages={{
                                            required: 'This field is required',
                                            minLength: 'Must be greater than 2 character',
                                            maxLength: 'Must be lesser than 10 character'
                                        }}

                                    />
                                </Col>
                            </Row>
                            <Row className="form-group">
                                <Label htmlFor="lastname" md={2}>Last Name</Label>
                                <Col md={10}>
                                    <Control.text model=".lastname" id="lastname" name="lastname" placeholder="Last Name" className="form-control"
                                    />
                                    <Errors
                                        className="text-danger"
                                        model=".lastname"
                                        show="touched"
                                        messages={{
                                            required: 'This field is required',
                                            minLength: 'Must be greater than 2 character',
                                            maxLength: 'Must be lesser than 10 character'
                                        }}

                                    />
                                </Col>
                            </Row>
                            <Row className="form-group">
                                <Label htmlFor="telnum" md={2}>Contact Tel.</Label>
                                <Col md={10}>
                                    <Control.text model=".telnum" id="telnum" name="telnum" placeholder="Tel. Number" className="form-control"
                                    />
                                    <Errors
                                        className="text-danger"
                                        model=".telnum"
                                        show="touched"
                                        messages={{
                                            required: 'This field is required',
                                            minLength: 'Must be greater than 2 character',
                                            maxLength: 'Must be lesser than 10 character',
                                            isNumber: 'Must be a number'
                                        }}
                                    />
                                </Col>
                            </Row>
                            <Row className="form-group">
                                <Label htmlFor="email" md={2}>Email</Label>
                                <Col md={10}>
                                    <Control.text model=".email" id="email" name="email" placeholder="Email" className="form-control"
                                    />
                                    <Errors
                                        className="text-danger"
                                        model=".email"
                                        show="touched"
                                        messages={{
                                            required: 'This field is required',
                                            validEmail: 'Invalid email'
                                        }}
                                    />
                                </Col>
                            </Row>
                            <Row className="form-group">
                                <Col md={{ size: 6, offset: 2 }}>
                                    <div className="form-check">
                                        <Label check>
                                            <Control.checkbox model=".agree" name="agree" className="form-check-input" /> {' '}
                                            <strong>May we contact you?</strong>
                                        </Label>
                                    </div>
                                </Col>
                                <Col md={{ size: 3, offset: 1 }}>
                                    <Control.select model=".contactType" name="contactType" className="form-control">
                                        <option>Tel. </option>
                                        <option>Email</option>
                                    </Control.select>
                                </Col>
                            </Row>
                            <Row className="form-group">
                                <Label htmlFor="message" md={2}>Your feedback</Label>
                                <Col md={10}>
                                    <Control.textarea model=".textarea" id="message" name="message" placeholder="Your feedback..." rows="10" className="form-control" />
                                </Col>
                            </Row>
                            <Row className="form-group">
                                <Col md={{ size: 10, offset: 2 }}>
                                    <Button className="btn btn-primary" >Send feedback</Button>
                                    <button className="btn btn-primary" onClick={handleChange}>Move to next</button>
                                </Col>
                            </Row>
                        </Form>
                   
                </TabPanel>

                <TabPanel value={value} index={1}>
                    <MessAddressForm />
                </TabPanel>
                <TabPanel value={value} index={2}>
                    <MessDetailsForm />
                </TabPanel>
                <TabPanel value={value} index={3}>
                    <MessImagesForm mess_id={mess_id} />
                </TabPanel>
                </div>
            </div>
        </div>
    );
}

