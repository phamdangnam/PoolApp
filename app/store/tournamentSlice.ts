// src/store/tournamentSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Tournament = {
  title: string;
  date: string;
  grade: string;
  img: string;
  background: string;
  location: string;
};

type TournamentState = {
  list: Tournament[];
};

const initialState: TournamentState = {
  list: [],
};

const tournamentSlice = createSlice({
  name: "tournament",
  initialState,
  reducers: {
    setTournaments(state, action: PayloadAction<Tournament[]>) {
      state.list = action.payload;
    },
  },
});

export const { setTournaments } = tournamentSlice.actions;
export default tournamentSlice.reducer;
