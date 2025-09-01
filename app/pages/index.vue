<script setup>
import { useTripStore } from '@/stores/trips'
const tripStore = useTripStore()

const trips = tripStore.getTrips
</script>

<template>
  <div>
    <h1>Home Page</h1>
  </div>
  <ul class="flex flex-wrap gap-2 align-center justify-center">
    <li v-for="trip in trips" :key="trip.id" class="card">
      <div class="card__title">
        <span class="card__title__data">{{ trip.name }}</span>
        <span class="card__title__data">{{ trip.country }}</span>
      </div>
      <figure class="card__figure">
        <img :src="trip.img" :alt="trip.slug" class="card__img" />
      </figure>
      <div class="card__rating">
        <span v-for="n in trip.rating" :key="n">★</span>
        <span v-for="n in 5 - trip.rating" :key="n">☆</span>
      </div>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
</style>