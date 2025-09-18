<template>
  <div>
    <div>
      <v-tabs
          v-model="tab"
          centered
          icons-and-text
      >
        <v-tabs-slider></v-tabs-slider>
        <v-tab @click="city=false">
          کشور
          <v-icon>mdi-earth</v-icon>
        </v-tab>
        <v-tab @click="city=true">
          شهر
          <v-icon>mdi-home-city</v-icon>
        </v-tab>
      </v-tabs>
    </div>
    <city v-if="city"/>
    <country v-else/>
  </div>

</template>

<script>
import City from "~/components/location/city";
import Country from "~/components/location/country";

export default {
  middleware: ["auth", async function (ctx) {
    try {
      await ctx.store.dispatch('location/getCountry')
    } catch (e) {
      console.log(e)
    }
  },
    async function (ctx) {
      try {
        await ctx.store.dispatch('location/getCity')
      } catch (e) {
        console.log(e)
      }
    },
  ],
  components: {Country, City},
  data() {
    return {
      tab: null,
      city: false
    }
  },
}
</script>
