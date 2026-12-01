

// Select HTML Elements

var cityName = document.getElementById("city-input")

var searchButton = document.getElementById("search-btn")

var loading = document.getElementById("loading")

var errorMessage = document.getElementById("error-message")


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
                console.log(error)
            }

            finishLoading()
        }else {
            alert("Cannot retrieve weather information")
        }
    } 

    // Handle Network Error
    xhr.onerror = function(){
        alert("Network Error")
    }

    // Send Request
    xhr.send()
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