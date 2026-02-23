document.addEventListener('DOMContentLoaded' , ()=>{
    const cityInput = document.getElementById("city-input")
    const getWeatherBtn = document.getElementById("get-weather-btn")
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const tempratureDisplay = document.getElementById("temperature");
    const descripitionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");

    // storing the key in some variables
    const API_KEY = "4fb3fde423660f0947edb94f16bc8790"

    getWeatherBtn.addEventListener('click' , async()=>{
        const city = cityInput.value.trim()
        if(!city) return; // if empty string then return false value

        //1. it may throw an error
        //2. server/database is always in another continent
        // so if you are making a web request then try making somekind of safe zone for example make it a try catch block

        try {
            const weatherData = await fetchweatherData(city)
            displayWeatherData(weatherData)
        } catch (error) {
            showError()
        }

        


    })

    // makinfg a web request
        async function fetchweatherData(city){
            // gets the data
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

            const response = await fetch(url)
            console.log(typeof response);
            console.log("RESPONSE" , response);

            if(!response.ok){
                throw new Error ("city not found");
            }

           const data = await response.json()
           return data;
            




        }

        function displayWeatherData(data){
            // displaying the weather data

            console.log(data);
            const {name , main , weather} = data
            cityNameDisplay.textContent = name;

            // unlock the display
            weatherInfo.classList.remove('hidden')
            errorMessage.classList.add('hidden')

            tempratureDisplay.textContent = `temprature : ${main.temp}`
            descripitionDisplay.textContent = `weather : ${weather[0].description}`

            


        }

        function showError(){
            // below line of code will make your error message display by hiding the weather info class and displaying the showerror message
            weatherInfo.classList.add('hidden');
            errorMessage.classList.remove('hidden');

        }
})