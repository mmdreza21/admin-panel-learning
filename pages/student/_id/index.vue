<template>
  <v-container grid-list-xs>
    <UserDetail :user="user"/>

  </v-container>
</template>

<script>
import UserDetail from "~/components/userCards/studentDetail";

export default {
  components: {UserDetail},
  middleware: ["auth"],
  data() {
    return {
      url: process.env.url,
      dialog: false,
      dialog1: false,
    }
  },
  async asyncData(ctx) {
    try {
      const {data} = await ctx.$axios.get(
          `user/student/${ctx.route.params.id}`
      )

      return {user: data}
    } catch (e) {
      await Promise.reject(e)
    }
  },

}
</script>


<style scoped>
h3 {
  margin: 5px;
}

span {
  font-size: 20px;
}
</style>