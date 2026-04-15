import {configureStore} from "@reduxjs/toolkit";
import SearchSlice from "@/features/redux/searchSlice.ts";

export const store = configureStore({
	reducer: {
		SearchSlice: SearchSlice.reducer,
	}
})

export default store
export type RootState = ReturnType<typeof store.getState>