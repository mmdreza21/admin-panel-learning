<template>
  <Datatabelss :orders="orders" headText="تکمیل شده " />
</template>

<script>
import Datatabelss from "~/components/fiscal/Datatabelss.vue"
export default {
  components: { Datatabelss },
  async asyncData(ctx) {
    try {
      let page = (+ctx.query.page || 1).toString()
      const { data } = await ctx.$axios.get(
        `/order/getsend?page=${page}?&limit=100`
      )
      // console.log(data)
      return {
        orders: data,
      }
    } catch (e) {
    await  Promise.reject(e)
    } finally {
      // this.loading = false
    }
  },
}
</script>