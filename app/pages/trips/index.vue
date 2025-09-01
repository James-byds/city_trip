<script setup>
import { useTripStore } from '@/stores/trips'
const tripStore = useTripStore()

const trips = tripStore.getTrips
const selectedCountry = ref('')
</script>

<template>
  <div>
    <h1>All trips</h1>
  </div>
  <select v-model.lazy="selectedCountry">
    <option value="" selected>All Countries</option>
    <option value="France">France</option>
    <option value="Italy">Italy</option>
    <option value="Spain">Spain</option>
  </select>
  <ul class="flex flex-wrap gap-2 align-center justify-center">
    <li v-for="trip in trips" 
    :key="trip.id" class="card">
      <div class="card__title">
        <span class="card__title__data">{{ trip.name }}</span>
        <span class="card__title__data">{{ trip.country }}</span>
      </div>
      <figure class="card__figure">
        <img :src="trip.img" :alt="trip.name" class="card__img" />
      </figure>
      <div class="card__rating">
        <span v-for="n in trip.rating" :key="n">★</span>
        <span v-for="n in 5 - trip.rating" :key="n">☆</span>
      </div>
      <NuxtLink :to="`/trips/${trip._id}`" class="card__link">See more</NuxtLink>
    </li>
  </ul>
</template>