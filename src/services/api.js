import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const sendTask = (task) => {
  return axios.post(API_URL, task);
};