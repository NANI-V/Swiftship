const geocode = async (place) => {
  try {
    const res = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          format: "json",
          q: place,
          limit: 1,
        },
        headers: {
          // Nominatim requires a valid UA / Referer
          "Accept-Language": "en",
        },
      }
    );

    if (res.data && res.data.length > 0) {
      return {
        lat: parseFloat(res.data[0].lat),
        lng: parseFloat(res.data[0].lon),
      };
    }

    return { lat: null, lng: null };
  } catch (err) {
    console.error("Geocoding error:", err);
    return { lat: null, lng: null };
  }
};