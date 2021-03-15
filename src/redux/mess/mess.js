export const Messes = (state = {isLoading: true, errMess: null, messes: []}, action) => {
    switch(action.type) {
        case "ADD_MESSES_TO_STORE":
            return {...state, isLoading: false, errMess: null, messes: action.payload};

        case "MESSES_LOADING":
            return {...state, isLoading: true, errMess: null, messes: []};

        case "MESSES_LOADING_FAILED":
            return {...state, isLoading: false, errMess: action.payload, messes: []};
        default:
            return state;
    }
}

export const MyMesses = (state = {isLoading: true, errMess: null, messes: []}, action) => {
    switch(action.type) {
        case "ADD_MY_MESSES_TO_STORE":
            return {...state, isLoading: false, errMess: null, messes: action.payload};

        case "MY_MESSES_LOADING":
            return {...state, isLoading: true, errMess: null, messes: []};

        case "MY_MESSESLOADING_FAILED":
            return {...state, isLoading: false, errMess: action.payload, messes: []};
        default:
            return state;
    }
}