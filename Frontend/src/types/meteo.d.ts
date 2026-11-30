interface MeteoResponse{
    current:{
    time: string
    interval: 900,
    temperature_2m: number,
    wind_speed_10m:number,
    relative_humidity_2m: number
    }
}