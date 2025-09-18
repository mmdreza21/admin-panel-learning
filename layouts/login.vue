<template>
  <v-app class="con" dark>
    <v-app-bar
        absolute
        dark
        prominent
        src="https://picsum.photos/1920/1080?random"
        fade-img-on-scroll
    >
      <template v-slot:img="{ props }">
        <v-img
            v-bind="props"
            gradient="to top right, rgba(55,236,186,.7), rgba(25,32,72,.7)"
        ></v-img>
      </template>

      <v-spacer/>
      <v-toolbar-title></v-toolbar-title>
      <v-spacer/>
    </v-app-bar>

    <v-container>
      <nuxt class="mt-16"/>
    </v-container>
  </v-app>
</template>

<script>
import Nav from "@/components/shared/Nav-app.vue"

export default {
  components: {Nav},
  data() {
    return {
      fixed: false,
      rightDrawer: false,
    }
  },
}
</script>


<style scoped>
.con {
  background-image: url("https://picsum.photos/1920/1080?random");
  width: 100%;
  height: 100%;
}
</style>