<template>
  <v-container>
    <v-row justify="space-around">
      <CommentCarts :teacher-comments="{data:[]}" :comments="comments"/>
    </v-row>
  </v-container>
</template>

<script>
import CommentCarts from "~/components/comments/CommentCarts";
import {mapGetters} from 'vuex'

export default {
  middleware: ["auth", async function (ctx) {
    try {
      const {data} = await ctx.$axios.get('/comments/admin/unchecked')

      await ctx.store.dispatch('comments/getComments', data)
    } catch (e) {
      await Promise.reject(e)
    }
  }],
  computed: {
    ...mapGetters({
      comments: 'comments/getCommentsState'
    })
  },
  name: "index",
  components: {CommentCarts}
}
</script>

<style scoped>

</style>