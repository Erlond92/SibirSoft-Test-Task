import {createSlice} from "@reduxjs/toolkit";

interface initialStateType {
	searchText: string;
}

const initialState: initialStateType = {
	searchText: "",
}

export const SearchSlice = createSlice({
	name: "SearchSlice",
	initialState: initialState,
	reducers: {
		changeText: (state, action: {payload: string}) => {
			state.searchText = action.payload;
		},
	}
})

export const { changeText } = SearchSlice.actions;
export default SearchSlice;