import { defineStore } from "pinia";

const apiURL = "https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/items/citytrips";
const apiURLSolodata = "https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/item/citytrips";

export const useTripStore = defineStore("tripStore", {
  state: () => ({
    trips: [
      { _id: "paris", name: "Paris", country: "France", rating: 4, img: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800" },
      { _id: "berlin", name: "Berlin", country: "Allemagne", rating: 3, img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=800" },
      { _id: "rome", name: "Rome", country: "Italie", rating: 5, img: "https://images.unsplash.com/photo-1526481280698-8fcc13fd1b5a?w=800" },
      { _id: "barcelona", name: "Barcelone", country: "Espagne", rating: 2, img: "https://images.unsplash.com/photo-1464790719320-516ecd75af6c?w=800" },
      { _id: "charleroi", name: "Charleroi", country: "Belgique", rating: 1, img: "https://charleroi.imgix.net/images/Wallo_2025-Homepage-site-web.jpg?auto=compress%2Cformat&crop=faces&fit=crop&h=521.07317073171&position=&q=50&w=872" },
    ],
  }),
  getters: {
    getTrips: (state) => state.trips,
    getCountries: (state) => {
      const countries = state.trips.map(trip => trip.country);
      return [...new Set(countries)]; // Renvoie une liste unique de pays
    }
  },
  actions: {
    addTrip(trip) {
      this.trips.push(trip);
    },
    async fetchTrips() {
      const {data} = await useFetch(apiURL);
      this.trips = data.value;
  },
  getTripById(id) {
    /*const {data} = await useFetch(`${apiURLSolodata}/${id}`);
    return data.value;*/
    return this.trips.find(trip => trip._id === id);
  },
  },
});
