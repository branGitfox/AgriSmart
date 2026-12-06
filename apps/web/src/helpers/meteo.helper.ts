import sun from '../assets/meteo/soleil.png'
import tempete from "../assets/meteo/tempete.png"
import temp_cloud from "../assets/meteo/temps-nuageux.png"
import temp_cloud_rainy from "../assets/meteo/temps.png"


function dynamicWeatherIcon(temp: number, wind: number, humidity: number) {

   
    if (wind >= 50) {
        return tempete
    }

    
    if (humidity >= 85 && temp <= 20) {
        return temp_cloud_rainy
    }

    if (humidity >= 65) {
        return temp_cloud
    }

    if (temp >= 20 && wind < 30) {
        return sun
    }

    return temp_cloud
}

function dynamicWeatherText(temp: number, wind: number, humidity: number) {
    if (wind >= 50) {
        return "Orageux et venteux"
    }

    if (humidity >= 85 && temp <= 20) {
        return "Pluie probable"
    }

    if (humidity >= 65) {
        return "Partiellement nuageux"
    }

    if (temp >= 20 && wind < 30) {
        return "Ensoleillé"
    }

    return "Nuageux"
}

export {
    dynamicWeatherIcon,
    dynamicWeatherText
}