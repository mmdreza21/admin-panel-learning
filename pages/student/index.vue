<template>
  <v-container fluid>
    <v-row align="center">
      <v-col cols="12">
        <DataTabel :teachers="teachers"/>
      </v-col>
      <v-col align="center" cols="12">
        <div class="text-center">
          <v-pagination
              dense
              v-model="page"
              :length="teachers.end"
              circle
          ></v-pagination>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import DataTabel from "~/components/userCards/studentTable"


export default {
  watchQuery: true,

  components: {DataTabel},
  computed: {
    page: {
      get() {
        return +this.$route.query.page
      },
      set(val) {
        this.$router.push({
          name: this.$route.name,
          query: {page: val},
        })
      },
    }
  },
  async asyncData(ctx) {
    try {
      let page = (+ctx.query.page || 1).toString()
      const {data} = await ctx.$axios.get(
          `/user/students/search?page=${page}&limit=40`
      )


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