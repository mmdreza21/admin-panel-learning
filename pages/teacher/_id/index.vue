<template>
  <v-container grid-list-xs>
    <UserDetail :user="user"/>

  </v-container>
</template>

<script>
import UserDetail from "~/components/userCards/UserDetail";

export default {
  components: {UserDetail},
  middleware: ["auth", async function (ctx) {
    try {
      const {data} = await ctx.$axios.get(`/comments/${ctx.route.params.id}`)
      console.log(data)
      const newArr = data.rated.concat(data.notRated)
      const obj = {data: newArr}
      await ctx.store.dispatch('comments/getTecherComments', obj)
    } catch (e) {
      await Promise.reject(e)
    }
  }],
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
          `user/teacher/user/${ctx.route.params.id}`
      )
      console.log(data)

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