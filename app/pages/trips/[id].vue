<script setup>
import { useTripStore } from '@/stores/trips'
const tripStore = useTripStore()

const route = useRoute()
const tripId = route.params.id
</script>

<template>
  <div>
    <h1>Home Page</h1>
  </div>
</template>