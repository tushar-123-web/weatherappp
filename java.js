const input = document.querySelector("#input");
const btn = document.querySelector("#btn");
const cityName = document.querySelector("#city-name");
const cityTime = document.querySelector("#city-time");
const cityTemp = document.querySelector('#city-temp')

 async function getData (cityName) {
 const promise = await fetch(`http://api.weatherapi.com/v1/current.json?key=ca291900bf7a4b938f2101704262803&q=${cityName}&aqi=yes`);
 return await promise.json();
};


btn.addEventListener("click", async () => {
  const value = input.value;
  const result = await getData(value);
  cityName.innerText = `${result.location.name} , ${result.location.region}, ${result.location.tz_id} , ${result.location.country}`;
  cityTime.innerText = `${result.location.localtime}`;
  cityTemp.innerText = `${result.current.temp_c}`;
  input.value = "";
})