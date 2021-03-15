export const Blogs = (state = {isLoading: true, errMess: null, blogs: []}, action) => {
    switch(action.type) {
        case "ADD_BLOGS_TO_STORE":
            return {...state, isLoading: false, errMess: null, blogs: action.payload};
        
        case "BLOGS_LOAGING":
            return {...state, isLoading: true, errMess: null, blogs: []};
        
        case "BLOGS_LOADING_FAILED": 
            return {...state, isLoading: false, errMess: action.payload, blogs: []};
        
        default:
            return state;
    }
}