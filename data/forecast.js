const request = require("request")
const forecast =(latitude, longitude, callback) => {
    const url = "https://api.weatherapi.com/v1/current.json?key=YOUR API KEY&q=" + latitude + "," + longitude + "&aqi=no"
    request({url, json:true},(error, response)=>{
        if(error)
        {
            callback("unable to connect to weather api service",undefined)
        }
        else if(response.body.error){
            callback(response.body.error.message,undefined)
        }
        else{
            callback(undefined, response.body.location.name + " its temperature is " + response.body.current.temp_c + " celsius")
        }
    })
}

module.exports = forecast