const geo = async () => {
  try {
    const box = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=youssoufia",
    );
    if (!box.ok) {
      console.log("status " + box.status);
    }
    return box.json();
  } catch (err) {
    console.log("this error " + err);
  }
};

const weather = async (latitude,longitude) => {
  try {
    const box = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}`,
    );
    if (!box.ok) {
      console.log("status " + box.status);
    }
    return box.json();
  } catch (err) {
    console.log("this error " + err);
  }
};

geo().then((test) => {
  weather(test.results[0].latitude,test.results[0].longitude)
});
