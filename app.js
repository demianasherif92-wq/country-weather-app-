const forecast = require("./data/forecast")
const geocode = require("./data/geocode")
 geocode(process.argv[2], (error , data) =>{
    console.log("error", error)
    console.log("data", data)
    if(error){
        return console.log(error)
    }
    forecast(data.latitude, data.longitude, (error, forecastData) =>{
        console.log("error", error)
        console.log("data", forecastData)
    })

} )
