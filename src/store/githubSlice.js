import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  github: {},
  repos: [],
};

export const getGithubUser = createAsyncThunk("githubSlice/getGithubUser",async (username) => {
    const { data } = await axios.get(`https://api.github.com/users/${username}`);
    return data;
  }
);

export const getGithubRepos = createAsyncThunk("githubSlice/getGithubRepos", async (username) => {
    const { data } = await axios.get(`https://api.github.com/users/${username}/repos`);
    return data;
  }
);

const githubSlice = createSlice({
  name: "githubSlice",
  initialState,
  reducers: {
    },
  extraReducers: (builder) => {
    builder
      .addCase(getGithubUser.fulfilled, (state, action) => {
        state.github = action.payload;
      })
      .addCase(getGithubRepos.fulfilled, (state, action) => {
        state.repos = action.payload;
      });
  },
});


export default githubSlice.reducer;
