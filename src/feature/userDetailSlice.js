import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { data } from 'react-router-dom';

//create action
export const createUser = createAsyncThunk("createUser", async (data, { rejectWithValue }) => {
    try {
        const response = await fetch("https://6427c8c146fd35eb7c45990d.mockapi.io/crud/crud1", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        return result;

    } catch (error) {
        return rejectWithValue(error)

    }
})

// Read action
export const showUser = createAsyncThunk('showUser', async (args, { rejectWithValue }) => {
    try {
        const response = await fetch('https://6427c8c146fd35eb7c45990d.mockapi.io/crud/crud1', {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })

        const result = await response.json()
        return result;

    } catch (error) {
        return rejectWithValue(error)
    }
})

// Delete action
export const deleteUser = createAsyncThunk("deleteUser", async (id, { rejectWithValue }) => {
    // console.log("kkk");
    try {
        const response = await fetch(`https://6427c8c146fd35eb7c45990d.mockapi.io/crud/crud1/${id}`, {
            method: "DELETE",
        })

        const result = await response.json()
        return result

    } catch (error) {
        return rejectWithValue(error)
    }
})

// updata action
export const updateUser = createAsyncThunk('updateUser', async (data, { rejectWithValue }) => {
    //   console.log("hhhh");
    try {
        const response = await fetch(`https://6427c8c146fd35eb7c45990d.mockapi.io/crud/crud1/${data.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })
        const result = await response.json()
        return result

    } catch (error) {
        return rejectWithValue(error)
    }
})

export const userDetail = createSlice({
    name: 'userDetail',
    initialState: {
        users: [],
        loading: false,
        error: null,
        searchData: [],
        deletedata : null,
    },

    reducers: {
        searchUser: (state, action) => {
            state.searchData = action.payload

        }
    },

    extraReducers: (builder) => {

        //create action
        builder.addCase(createUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(createUser.fulfilled, (state, action) => {
            state.loading = false;
            // state.users = action.payload
        })

        builder.addCase(createUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.massage
        })

        // Read action
        builder.addCase(showUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(showUser.fulfilled, (state, action) => {
            state.loading = false;
            state.users = action.payload
        })

        builder.addCase(showUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
        })

        // Delete action
        builder.addCase(deleteUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteUser.fulfilled, (state, action) => {
            state.loading = false;
            state.deletedata = action.payload
            if (state.deletedata.id) {
                state.users = state.users.filter((res) => res.id !== state.deletedata.id)
            }
        })

        builder.addCase(deleteUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
        })

        //update action
        builder.addCase(updateUser.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateUser.fulfilled, (state, action) => {
            state.loading = false;
            // state.users = action.payload
        })

        builder.addCase(updateUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.massage
        })
    }
});

export default userDetail.reducer;
export const { searchUser } = userDetail.actions;

