import { configureStore } from "@reduxjs/toolkit";
import githubSlice from "./githubSlice.js";

export const store = configureStore({
    reducer: {
        github: githubSlice
    }
})

