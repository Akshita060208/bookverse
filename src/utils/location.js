export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => reject(error)
    );
  });
};

export const getCityFromCoords = async (lat, lng) => {
  const apiKey = "YOUR_API_KEY";

  const res = await fetch(
    `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=${apiKey}`
  );

  const data = await res.json();

  return (
    data.results[0].components.city ||
    data.results[0].components.town ||
    data.results[0].components.village
  );
};