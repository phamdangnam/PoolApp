import axios from "axios";
const url = "http://127.0.0.1:5000/events";

export const getTournamentInfo = async (eventTitle: string) => {
  return axios.get(`${url}/${eventTitle}`);
};
