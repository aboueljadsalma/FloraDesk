
export async function getcoorednn(city) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`
    );

    if (!res.ok) throw new Error(res.status);

    const data = await res.json();

    return data.results?.[0] || null;
  } catch (error) {
    console.log(error.message);
    return null;
  }
}

export async function getweather(latitude, longitude) {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`
    );

    if (!res.ok) throw new Error(res.status);

    const data = await res.json();

    return data;
  } catch (error) {
    console.log(error.message);
    return null;
  }
}
