<script setup>
import { useTripStore } from '@/stores/trips'
const tripStore = useTripStore()

const route = useRoute()
const tripId = route.params.id

const selectedTrip = tripStore.getTripById(tripId) || { name: 'Unknown', country: 'Unknown', rating: 0 };
console.log(selectedTrip);
</script>

<template>
  <div class="card">
    <h1>Trip {{ tripId }} Page</h1>
    <p>Name: {{ selectedTrip.name }}</p>
    <p>Country: {{ selectedTrip.country }}</p>
    <img :src="selectedTrip.img" :alt="selectedTrip.name" v-if="selectedTrip.img" />
    <p>Rating: {{ selectedTrip.rating }}</p>
  </div>
</template>