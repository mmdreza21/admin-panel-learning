<template>
  <div>
    <div>
      <v-tabs v-model="tab" centered icons-and-text>
        <v-tabs-slider></v-tabs-slider>
        <v-tab to="/tickets/newTicket">
          تیکت های باز
          <v-icon>mdi-ticket-confirmation</v-icon>
        </v-tab>
        <v-tab to="/tickets/newTicket">
          تیکت های بسته شده
          <v-icon>mdi-ticket</v-icon>
        </v-tab>
      </v-tabs>
    </div>

    <!--    <Ticket v-if="$route.query.ticket=newTicket"/>-->
    <!--    <NewTicket v-else/>-->
  </div>
</template>

<script>


export default {
  watchQuery: true,
  middleware: [
    "auth",
    async function (ctx) {
      try {
        await ctx.store.dispatch("tickets/getTicket")
      } catch (e) {
        console.log(e)
      }
    },
    async function (ctx) {
      try {
        const page = +(ctx.route.query.page) || 1
        const {data} = await ctx.$axios.get(`/ticket?page=${page}&limit=1`)
        await ctx.store.dispatch("tickets/getAllTicket", data)
      } catch (e) {
        console.log(e)
      }
    },
  ],

  data() {
    return {
      tab: null,
      newTicket: false,
    }
  },
}
</script>
