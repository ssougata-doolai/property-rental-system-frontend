import React, { useState } from 'react';
import { useHistory } from "react-router-dom";
import SearchIcon from '@material-ui/icons/Search';
import { Card } from 'reactstrap';
import TextField from '@material-ui/core/TextField';
import {  
    Modal, ModalHeader, ModalBody } from 'reactstrap';

const SearchBar = () => {
    const [isModalOpen, setModal] = useState(false);
    const [data, setInputData] = useState({
        area: ''
    })
    let history = useHistory();    

    const handleInputChange = (event) => {
        setInputData({...data, [event.target.name]: event.target.value})
    }

    const handleSearchbarClick = () => {
        const width = window.innerWidth;
        const breakpoint = 620;
        if(width < breakpoint){
            toggleModal();
            // alert("click");
        }     
    }

    const toggleModal = () => {
        setModal(!isModalOpen);
    }

    const handleSearchbarFocus = () => {
        const width = window.innerWidth;
        const breakpoint = 620;
        if(width > breakpoint){
            var x = document.getElementById("searchbarExt");
            if (x.style.display === "none") {
                x.style.display = "block";
            } 
        }
    }

    const handleSearchFormSubmit = (event) => {
        event.preventDefault();
        history.push(`/mess/list/?area=${data.area}`);
        // redirectMessList();
        // console.log(history.location);
        // console.log(location);
        // console.log(event.target);
    }

        return (
            <div className="" id="floating-search-bar" onClick={handleSearchbarClick}>
                <Modal isOpen={isModalOpen} onToggle={toggleModal}>
                    <ModalHeader toggle={toggleModal} style={{ textAlign: 'right' }} > Search </ModalHeader>
                    <ModalBody>
                    <form onSubmit={handleSearchFormSubmit}>
                        <div className="row">
                        <div className="col-12">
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
                        </div>
                        </div>                        
                        <button type="submit" className="btn btn-block btn-success">Search</button>
                    </form>
                    </ModalBody>
                </Modal>   
                <div className="container">
                    {/* <Card id="floating_search_box" onClick={this.handleSearchbarClick}> 
                        <form>
                            <div className="row" style={{ padding: "1%" }}>
                                <div className="col col-md-9">                    
                                    <TextField id="outlined-basic" label="Outlined" variant="outlined" fullWidth />                    
                                </div>
                                <div className="col col-md-3">                    
                                    <Button >Search</Button>
                                </div>
                            </div>
                        </form>                                       
                    </Card> */}
                    <div>
                    <form method="GET" action="/mess/list/" onSubmit={handleSearchFormSubmit}>
                        <div className="input-group searche">
                            <input className="form-control"
                                type="text" 
                                name="area" 
                                required autoComplete="off"
                                value={data.area} onChange={handleInputChange}
                                onFocus={handleSearchbarFocus}
                                placeholder="Search by area, city, location" />

                            <div className="input-group-append">
                                <button className="btn btn-danger searchbtn" type="submit"> <SearchIcon fontSize="large" /></button>
                            </div>
                        </div>
                        <div id="searchbarExt" style={{display: 'none'}}>
                            <Card>
                                <input />
                            </Card>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        )
}

export default SearchBar;