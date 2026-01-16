import axios from "axios";

const API_KEY = "MhAodEJIJxQMxW9XqxKjyXfNYdLoOIym";
const BASE_URL = "https://api.giphy.com/v1/gifs/search"; // Added back for better organization

export const getGifs = async (searchTerm) => {
  // We send a request to Giphy and 'await' the response
  const response = await axios.get(BASE_URL, {
    params: {
      api_key: API_KEY,
      q: searchTerm,
      limit: 10,
    },
  });

  // Giphy buries the actual list of gifs inside .data.data
  return response.data.data;
};
