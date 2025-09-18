<template>
  <v-app :class="!$vuetify.theme.dark?'mmd':'tab_Div'">
    <Nav/>
    <v-main>
      <v-container>
        <nuxt/>
      </v-container>
    </v-main>

    <v-footer mt-5 :absolute="!fixed" app>
      <span>{{ new Date().getFullYear() }} &copy;</span>-
      <v-icon color="red">mdi-heart-outline</v-icon>

      designed with my
    </v-footer>
  </v-app>
</template>

<script>
import Nav from "@/components/shared/Nav-app.vue"

export default {
  name: "default",
  components: {Nav},
  data() {
    return {

      fixed: false,
      rightDrawer: false,
    }
  },
}
</script>

<style>
.mmd {
  background-color: #CFD8DC !important;
}

.tab_Div {
  background-color: #37474F !important;
}
</style>