import { applyMiddleware, combineReducers, createStore } from "redux";
import logger from "redux-logger";
import thunk from "redux-thunk";
import { Reducer, initialState } from "./reducer";
import { createForms } from 'react-redux-form';
import { InitialPhoneNo } from "./forms";
import { Messes, MyMesses } from './mess/mess';
import { Blogs } from "./blog/blog";

export const ConfigureStore = () => {
    const store = createStore(
        combineReducers({
            messes: Messes,
            myMesses: MyMesses,
            blogs: Blogs,
            initialState: initialState,
            ...createForms({
                phoneNo: InitialPhoneNo
            })
        }),
        applyMiddleware(thunk, logger)
    );
    return store;
};