   
  let formMeteo = document.getElementById("form-meteo");
  let pCity=document.getElementById("p-city")
  let pTempereteaur=document.getElementById("p-temperateur")
  let pVent=document.getElementById("p-vent")
  let pPrecipitation=document.getElementById("p-precipitation")
  let pConseil=document.getElementById("p-conseil")
 
formMeteo.addEventListener("submit", (e) => {
  e.preventDefault();

  getMeteo(e.target.input.value);
  formMeteo.reset()
});

function getMeteo(ville) {
  fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&format=json&countryCode=MA`
  )
    .then((reponse) => reponse.json())
    .then((data) => {
      console.log(data.results[0]);
      let latitude= data.results[0].latitude
      let longitude=data.results[0].longitude
      let name=data.results[0].name
      pCity.innerText=name
       getCityMeteo(latitude,longitude)

    });
}
function getCityMeteo(latitude,longitude){
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
  .then(reponse=>reponse.json())
  .then(data=>{ 
    let temperature=data.current.temperature_2m
    let precipitation=data.current.precipitation
    let windSpeed=data.current.wind_speed_10m

    pTempereteaur.innerText= temperature + "°"
    pPrecipitation.innerText= precipitation+"mm"
    pVent.innerText=windSpeed+"Km/h"
    console.log(data.current)
    pConseil.innerText= getConseil(temperature,precipitation,windSpeed)
})
}
//  console.log(getConseil(35,2,15))
function getConseil(temperature,precipitation,windSpeed){
  console.log(true)
  console.log(temperature)
  switch(true){
  
    case (temperature>=20 ):
  
    return "Forte chaleur : arroser tôt le matin et protéger les plantes."
    
    case ( windSpeed >=10) :
    return"Vent fort : protéger les plantes et éviter les pulvérisations."
    
    case ( precipitation>10):

    return "Pluie importante : réduire l'arrosage et vérifier le drainage."
    
    default :
     return "Conditions normales : maintenir un entretien régulier des plantes."

  }
}

