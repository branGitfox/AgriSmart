import { createContext } from 'react'

const MeteoContext = createContext<MeteoResponse['current']>({
  time: new Date().toISOString(),
  interval: 900,
  temperature_2m: 13.8,
  wind_speed_10m: 3.4,
  relative_humidity_2m: 12,
})

export default MeteoContext
