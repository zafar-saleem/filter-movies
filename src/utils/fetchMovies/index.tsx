import axios from "axios";

export const fetchMoviesList = async (
  page: number = 0, search: string | null, genre: string | null,
) => {
  axios.interceptors.request.use(config => {
    const authToken = localStorage.getItem('MOVIES_TOKEN');
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }

    return config;
  });
  
  return axios
    .get(`${process.env.NEXT_PUBLIC_MOVIES_URL}`, {
      params: {
        page: page,
        search: search,
        genre: genre,
      }
    })
    .then(response => response)
    .catch(error => error);
}
