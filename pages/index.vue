<template>
  <users-card :users="users" page-name="چکشده"/>

</template>
<script>
import AddBook from "@/components/admin/AddBook.vue"
import UsersCard from "~/components/userCards/UsersCard";

export default {
  middleware: "auth",
  watchQuery: true,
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
    },
  },
  components: {UsersCard, AddBook},
  data() {
    return {
      show: false,
      imdurl: process.env.imgUrl,
    }
  },
  async asyncData(ctx) {
    try {
      let page = (+ctx.query.page || 1).toString()
      const {data} = await ctx.$axios.get(`/user/admin/teachers?checked=true&page${page}&limit=10`)

      return {
        users: data,

      }
    } catch (e) {
      console.log(e)
      await Promise.reject(e)
    }
  },
}
</script>

<style scoped>
.title {
  margin: 20px;
}

/* #btn-de {
  border: red solid 1px;
} */
</style>