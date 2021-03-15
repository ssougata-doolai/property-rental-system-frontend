import React from 'react';
import Snackbar from '@material-ui/core/Snackbar';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';

function SnackbarMsg(props) {
    return(
        <Snackbar
            anchorOrigin={{
                vertical: 'top',
                horizontal: 'center',
            }}
            open={props.open}
            autoHideDuration={props.autoHideDuration}
            onClose={props.onClose}
            message={props.msg}
            action={
            <React.Fragment>
                <IconButton size="small" aria-label="close" color="inherit" onClick={props.onClose}>
                    <CloseIcon fontSize="small" />
                </IconButton>
            </React.Fragment>
            }
        >
        </Snackbar>
    )
}

export default SnackbarMsg;