import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Location State Type
type LocationState = {
    startingPoint: string;
    destination: string;
};

// Initial State
const initialState: LocationState = {
    startingPoint: "",
    destination: "",
};

// Location Slice
const locationSlice = createSlice({
    name: "location",
    initialState,
    reducers: {
        // Update Starting Point
        setStartingPoint: (state, action: PayloadAction<string>) => {
            state.startingPoint = action.payload;
        },

        // Update Destination
        setDestination: (state, action: PayloadAction<string>) => {
            state.destination = action.payload;
        },

        // Clear Both Locations
        clearLocations: (state) => {
            state.startingPoint = "";
            state.destination = "";
        },
    },
});

// Export Actions
export const { setStartingPoint, setDestination, clearLocations } =
    locationSlice.actions;

// Export Reducer
export default locationSlice.reducer;