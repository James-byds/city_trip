<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-gray-800 text-white p-4">
      <h1 class="text-2xl">My Application</h1>
      <nav>
        <ul class="flex space-x-4">
          <li><NuxtLink to="/" class="hover:underline">Home</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:underline">About</NuxtLink></li>
          <li><NuxtLink to="/trips" class="hover:underline">Trips</NuxtLink></li>
        </ul>
      </nav>
    </header>
    <main class="flex-grow p-4">
      <slot />
    </main>
  </div>
</template>

<style>
@import "tailwindcss";
/* Additional custom styles can be added here */

</style>