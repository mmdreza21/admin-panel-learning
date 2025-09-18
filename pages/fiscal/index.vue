<template>
  <v-container fluid>

    <Datatabelss :orders="orders"/>
  </v-container>
</template>

<script>
import Datatabelss from "~/components/fiscal/Datatabelss.vue"


export default {
  watchQuery: true,

  components: {Datatabelss},
  async asyncData(ctx) {
    try {
      let page = (+ctx.query.page || 1).toString()
      const {data} = await ctx.$axios.get(
          `/fiscal/query?page=${page}?&limit=80`
      )
      // console.log(data)
      return {
        orders: data,
      }
    } catch (e) {
      await Promise.reject(e)
    } finally {
      // this.loading = false
    }
  },
}
</script>