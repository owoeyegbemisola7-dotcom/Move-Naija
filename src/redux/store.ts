import { configureStore } from "@reduxjs/toolkit";

// Reducers
import locationReducer from "./features/location/locationSlice";

// Configure Store
export const store = configureStore({
    reducer: {
        location: locationReducer,
    },
});

// Root State Type
export type RootState = ReturnType<typeof store.getState>;

// Dispatch Type
export type AppDispatch = typeof store.dispatch;