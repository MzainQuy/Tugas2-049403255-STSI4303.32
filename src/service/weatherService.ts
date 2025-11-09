
import axios from 'axios';

// 1. Definisikan interface untuk data kita.
export interface WeatherItem {
  id: number;
  time: string;
  temperature: number;
}

const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m';

// 2. Buat "cache" sederhana agar tidak perlu fetch berulang kali
let weatherDataCache: WeatherItem[] = [];

// 3. Fungsi utama untuk mengambil dan mentransformasi data
export const getWeatherForecast = async (): Promise<WeatherItem[]> => {
  // Jika cache sudah ada, kembalikan cache
  if (weatherDataCache.length > 0) {
    return weatherDataCache;
  }

  try {
    const response = await axios.get(API_URL);
    const hourlyData = response.data.hourly;

    const timeArray: string[] = hourlyData.time;
    const tempArray: number[] = hourlyData.temperature_2m;

    // "Gabungkan" dua array tersebut menjadi satu array objek
    const transformedData = timeArray.map((t, index) => {
      return {
        id: index, // Kita gunakan index array sebagai ID unik
        time: t,
        temperature: tempArray[index]
      };
    });

    // Simpan ke cache dan kembalikan
    weatherDataCache = transformedData;
    return weatherDataCache;

  } catch (error) {
    console.error("Gagal mengambil data cuaca:", error);
    return []; // Kembalikan array kosong jika gagal
  }
};

// 4. Fungsi untuk mengambil satu item berdasarkan ID-nya
export const getWeatherDetail = async (id: number): Promise<WeatherItem | undefined> => {
  // Pastikan data sudah di-fetch terlebih dahulu
  await getWeatherForecast();
  
  // Cari item di cache berdasarkan ID
  return weatherDataCache.find(item => item.id === id);
};