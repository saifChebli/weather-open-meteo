

// Select HTML Elements

var cityName = document.getElementById("city-input")

var searchButton = document.getElementById("search-btn")

var loading = document.getElementById("loading")

var errorMessage = document.getElementById("error-message")

var city = document.getElementById("city-name")

var countryName = document.getElementById("country-name")

var temperature = document.getElementById("temperature")
// Search City Event

searchButton.addEventListener("click" , function(){
    searchCity()
})



function searchCity() {
    
    // Validate input

    var city = cityName.value.trim()

    if (city === "") {
        alert("Please enter a city name")
        return
    }

    showLoading()

    searchButton.disabled = true

    searchButton.textContent = "Searching..."

    console.log(city)

    // Geocoding Api URL

    var geoCodingURL = "https://geocoding-api.open-meteo.com/v1/search"
    + "?name=" + city
    + "&count=1"
    + "&language=en"
    + "&format=json"

    var xhr = new XMLHttpRequest() // this object will handle the HTTP communication

    // Configure the request

    xhr.open("GET" , geoCodingURL) // Configure the request: HTTP method : GET / URL : geocoding endpoint

    // Handle response

    xhr.onload = function(){ // Request finishes this callback function executes

        if (xhr.status === 200) {
            var data

            try {
                data = JSON.parse(xhr.responseText)
            } catch (error) {
                
                displayError("Unable to parse weather information")
                finishLoading()
                return
            }

            // Check if city exists

            if (!data.results || data.results.length === 0) {
                displayError("City not found. Please try another city")
                finishLoading()
                return
            }

            

            var cityData = data.results[0]
           
            getWeather(
                cityData.latitude,
                cityData.longitude,
                cityData.name,
                cityData.country
            )

            finishLoading()
        }else {
            displayError("Cannot retrieve weather information")
        }
    } 

    // Handle Network Error
    xhr.onerror = function(){
        alert("Network Error")
    }

    // Send Request
    xhr.send()
}




function getWeather(latitude , longitude , city , country) {
    
    var weatherURL = "https://api.open-meteo.com/v1/forecast"
                      + "?latitude=" + latitude
                      + "&longitude=" + longitude
                      + "&current=temperature_2m"
                      + ",relative_humidity_2m"
                      + ",apparent_temperature"
                      + ",wind_speed_10m"
                      + ",weather_code"

    var xhr = new XMLHttpRequest()     
    
    xhr.open("GET" , weatherURL)

    xhr.onload = function(){
        if (xhr.status === 200) {
            var data

            try {
                data = JSON.parse(xhr.responseText)
            } catch (error) {
                displayError("Unable to parse weather data") 
                finishLoading()
                return   
            }

            // Display weather
            displayWeather(data , city , country)
        }else {
            displayError("Unable to retrieve weather data")
        }
        finishLoading()
    }

    xhr.onerror = function(){
        displayError("Network error !")
        finishLoading()
    }

    xhr.send()
}



function displayWeather(weatherInfo , cityName , country ){

  var currentWeather = weatherInfo.current

  // Location

  city.textContent = cityName

  countryName.textContent = country

  // Temperature

  temperature.textContent = Math.round(currentWeather.temperature_2m) + "°C"
}











// Helpers 

function showLoading() {
    loading.classList.remove("hidden")
}

function finishLoading() {
    loading.classList.add("hidden")

    searchButton.disabled = false

    searchButton.textContent = "Search"
}

function displayError(message) {
    errorMessage.textContent = message

    errorMessage.classList.remove("hidden")
}

function hideError() {
    errorMessage.classList.add("hidden")

    errorMessage.textContent = ""
}