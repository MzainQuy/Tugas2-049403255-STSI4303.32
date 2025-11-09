<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Detail Cuaca</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div v-if="weatherItem">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Prakiraan Detail</ion-card-title>
          </ion-card-header>
          
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <h3>Waktu Pengukuran</h3>
                  <p>{{ formatTime(weatherItem.time) }}</p>
                </ion-label>
              </ion-item>
              
              <ion-item>
                <ion-label>
                  <h3>Temperatur</h3>
                  <p style="font-size: 1.5rem; font-weight: bold;">
                    {{ weatherItem.temperature }} °C
                  </p>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>
      </div>

      <div v-else>
        <ion-item>
          <ion-label>Data tidak ditemukan.</ion-label>
        </ion-item>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/vue';
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
// Import service dan interface kita
import { getWeatherDetail, type WeatherItem } from '../service/weatherService';

const route = useRoute(); // Untuk mengambil parameter ID dari URL
const weatherItem = ref<WeatherItem | undefined>();

onMounted(async () => {
  // 1. Ambil ID dari parameter URL
  const id = parseInt(route.params.id as string, 10);
  
  // 2. Panggil service untuk mendapatkan detail berdasarkan ID
  weatherItem.value = await getWeatherDetail(id);
});

// Fungsi helper yang sama untuk format waktu
const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
</script>