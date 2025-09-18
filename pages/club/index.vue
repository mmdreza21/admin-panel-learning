<template>
  <div>
    <div class="mb-8">
      <v-tabs
          v-model="tab"
          centered
          icons-and-text
      >
        <v-tabs-slider></v-tabs-slider>
        <v-tab exact to="/club">
          چک نشده ها
          <v-icon>mdi-checkbox-multiple-blank-outline</v-icon>
        </v-tab>
        <v-tab exact to="/club/checked">
          همه ی پیام
          <v-icon>mdi-checkbox-marked-outline</v-icon>
        </v-tab>
      </v-tabs>
    </div>
    <ClubInPut/>
    <club-cart :clubs="clubs"/>
  </div>

</template>

<script>
import ClubCart from "~/components/club/ClubCart";
import ClubInPut from "~/components/club/ClubInPut";
import {mapGetters} from "vuex";

export default {
  name: "clubMsgs",
  data() {
    return {
      tab: null
    }
  },
  components: {ClubCart, ClubInPut},
  async asyncData(ctx) {
    try {
      const {data} = await ctx.$axios.get('/club/admin/unchecked')
      await ctx.store.dispatch('club/getClub', data)
    } catch (e) {
      await Promise.reject(e)
    }
  },
  computed: {
    ...mapGetters({
      clubs: 'club/getClubState'
    })
  },

  mounted() {
    this.socket = this.$nuxtSocket({
      channel: '/clubMsgs'
    })
    this.socket.on('add', (data) => {
      console.log(data)
      switch (data.action) {
        case "create":
          this.$store.dispatch('club/addClub', data.data)
          break
        case "check":
          this.$store.dispatch('club/editClub', data.data)
          break
        case "delete":
          this.$store.dispatch('club/deleteClub', data.data)
      }
    })
    this.socket.on('answer',data=>{

    })

  },
  methods: {}


}
</script>

<style scoped>

</style>