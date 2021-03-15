// import { Card } from '@material-ui/core';
import React from 'react';
import { useHistory } from "react-router-dom";
import SignIn from './LoginComponent';
import { Card } from 'reactstrap';

const SignInPage = () => {
    let history = useHistory();
    return(
        <Card style={{ padding: "30px" }}>
            <SignIn history={history} />
        </Card>
    )
}

export default SignInPage;