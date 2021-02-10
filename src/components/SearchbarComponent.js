import React, { Component } from 'react';
import SearchIcon from '@material-ui/icons/Search';

export default class SearchBar extends Component {

    constructor(props) {
        super(props);
        this.state = {
            content: null,
        };
        this.bmChange = this.bmChange.bind(this);
    }

    bmChange = event => {
        this.setState({ [event.target.name]: event.target.value });
    };

    submitBM = event => {
        event.preventDefault();
        window.location.href = '/userml2/' + this.state.content;
    };

    render() {
        const { content } = this.state;
        return (
            <div className="container">
            <div id="floating_search_box">
                <form onReset={this.resetBM} onSubmit={this.submitBM}>
                    <div className="input-group mb-3 searche">
                        <input className="form-control"
                            type="text" name="content" required autoComplete="off"
                            value={content} onChange={this.bmChange}
                            placeholder="Search by area, city, location" />

                        <div className="input-group-append">
                            <button className="btn btn-danger searchbtn" type="submit"> <SearchIcon fontSize="large" /></button>
                        </div>
                    </div>
                </form>
            </div>
            </div>
        )
    }
}
