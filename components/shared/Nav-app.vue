<template>
  <div>
    <v-app-bar
        :clipped-right="clipped"
        absolute
        app
        prominent

        :src="require('../../assets/images/header-3.png')"
    >

      <v-app-bar-nav-icon @click.stop="rightDrawer = !rightDrawer"/>

      <v-btn icon @click="$vuetify.theme.dark = !$vuetify.theme.dark" text>
        <v-icon> mdi-theme-light-dark</v-icon>
      </v-btn>
      <v-btn icon to="/search">
        <v-icon> mdi-magnify</v-icon>
      </v-btn>

      <v-btn icon to="/setting/topDownPic">
        <v-icon> mdi-cogs</v-icon>
      </v-btn>

      <v-spacer></v-spacer>
      <!--Todo-->
      <v-toolbar-title class="mb-5">


        اموزشگاه
        <v-icon n x-large color="deep-orange accent-4">mdi-web-box</v-icon>
        italki


      </v-toolbar-title>
      <v-spacer></v-spacer>

      <v-btn v-if="$auth.loggedIn" @click="getout" text>
        خروج
        <v-icon>mdi-logout</v-icon>
      </v-btn>

      <template v-slot:extension>
        <Tabs/>
      </template>
    </v-app-bar>
    <v-navigation-drawer
        v-model="rightDrawer"
        :clipped="clipped"
        right
        :color="$vuetify.theme.dark?'#546E7A':'#ECEFF1'"
        absolute
        fixed
        app

    >
      <App-list/>
    </v-navigation-drawer>
  </div>
</template>


<script>
import AppList from "./App-List.vue"
import Tabs from "./App-Tabs.vue"

export default {
  components: {Tabs, AppList},
  data() {
    return {

      clipped: true,
      drawer: false,

      miniVariant: false,
      right: true,
      rightDrawer: false,
    }
  },
  methods: {
    async getout() {
      try {
        await this.$auth.logout("local")
      } catch (e) {
        console.log(e)
      }
    },
  },
}
</script>

<style scoped>

</style>