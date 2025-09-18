<template>
  <UsersCart :users="users" page-name="unchecked"/>

</template>
<script>
import AddBook from "@/components/admin/AddBook.vue"
import UsersCart from "~/components/userCards/UsersCard";

export default {
  middleware: "auth",
  watchQuery: true,
  components: {UsersCart, AddBook},

  async asyncData(ctx) {
    try {
      let page = (+ctx.query.page || 1).toString()
      const {data} = await ctx.$axios.get(`/user/admin/teachers?iWannaCheck=true&&page${page}&limit=10`)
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