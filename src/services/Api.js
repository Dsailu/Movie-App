const BASEURL = "https://imdb.iamidiotareyoutoo.com/search?";
export const getMovies = async () => {
    const response = await fetch(`${BASEURL}tt=tt2250912`);         
    if (!response.ok) {
        throw new Error("Failed to fetch movies");
    }       
    const data = await response.json();
    return data
}
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASEURL}q=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};