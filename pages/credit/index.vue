<template>
  <v-container fluid>

    <Datatabelss :teachers="teachers"/>
  </v-container>
</template>

<script>
import Datatabelss from "~/components/userCards/creditTeachers"


export default {
  watchQuery: true,

  components: {Datatabelss},
  async asyncData(ctx) {
    try {
      let page = (+ctx.query.page || 1).toString()
      const {data} = await ctx.$axios.get(
          `/user/admin/creditTeacher`
      )
      // console.log(data)
      return {
        teachers: data,
      }
    } catch (e) {
      await Promise.reject(e)
    } finally {
      // this.loading = false
    }
  },
}
</script>