<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Prakiraan Cuaca Jakarta</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Prakiraan Cuaca</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-list>
        <ion-item v-if="isLoading">
          <ion-label>Memuat data...</ion-label>
          <ion-spinner slot="end"></ion-spinner>
        </ion-item>
        
        <ion-item 
          v-for="item in weatherList" 
          :key="item.id"
          :router-link="'/detail/' + item.id" 
          :detail="true">
          
          <ion-label>
            {{ formatTime(item.time) }}
          </ion-label>
        </ion-item>
      </ion-list>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonContent, 
  IonHeader, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonSpinner 
} from '@ionic/vue';
import { ref, onMounted } from 'vue';
// Import service dan interface kita
import { getWeatherForecast, type WeatherItem } from '../service/weatherService';

const weatherList = ref<WeatherItem[]>([]);
const isLoading = ref(true);

// Panggil service saat komponen di-mount
onMounted(async () => {
  isLoading.value = true;
  weatherList.value = await getWeatherForecast();
  isLoading.value = false;
});

// Fungsi helper kecil untuk format waktu
const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}
</script>