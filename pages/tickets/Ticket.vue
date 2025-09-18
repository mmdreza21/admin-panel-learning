<template>
  <div>
    <div>
      <v-tabs v-model="tab" centered icons-and-text>
        <v-tabs-slider></v-tabs-slider>
        <v-tab exact nuxt to="/tickets/newTicket">
          تیکت های باز
          <v-icon>mdi-ticket-confirmation</v-icon>
        </v-tab>
        <v-tab exact nuxt to="/tickets/student">
          تیکت های دانش آموزان
          <v-icon>mdi-ticket-confirmation</v-icon>
        </v-tab>
        <v-tab exact nuxt to="/tickets/Ticket">
          تیکت های بسته شده
          <v-icon>mdi-ticket</v-icon>
        </v-tab>
      </v-tabs>
    </div>
    <v-data-table
        :headers="headers"
        :items="ticket.data"
        hide-default-footer
        sort-by="title"
        class="elevation-5"
        expand-icon="mdi-ticket-confirmation"
    >

      <template v-slot:[`item.actions`]="{ item }">
        <v-hover v-slot="{ hover }">
          <v-icon small color="blue" @click="showComment(item)">
            {{ hover ? "mdi-text" : "mdi-text-box" }}
          </v-icon
          >
        </v-hover>

        <v-hover v-slot="{ hover }">
          <v-btn icon small nuxt :to="`/tickets/${item._id}`">
            <v-icon small color="red">
              {{ hover ? "mdi-account-details" : "mdi-account-details-outline" }}
            </v-icon>
          </v-btn>
        </v-hover>
      </template>
    </v-data-table>
    <div class="text-center">
      <v-pagination
          dense
          v-model="page"
          :length="ticket.end"
          circle
      ></v-pagination>
    </div>
    <v-dialog v-model="textDialog" max-width="500">
      <v-card class="pa-8" width="500" height="300">
        <p align="center">{{ selectedItem.text }}</p>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import {mapGetters} from "vuex"

export default {
  middleware: ["auth",],
  watchQuery: true,
  data() {
    return {
      snackbar: false,
      text: "",
      color: "red",
      editDialog: false,
      timeout: 4000,
      loading: false,
      valid: false,
      catRules: [(v) => !!v || "this fild is required!"],
      textRules: [
        (v) => !!v || "this fild is required!",
        (v) => (v && v.length >= 3) || "please enter atlest(3) caractor!",
      ],

      flag: undefined,
      title: "",
      tab: null,
      imdurl: process.env.imgUrl,
      flagPath: "",
      dialog: false,
      textDialog: false,
      dialogDelete: false,
      headers: [
        {
          text: "ایمیل کاربر",
          align: "center",
          value: "userId.email",
        },
        {
          text: "موضوع",
          align: "center",
          value: "subject",
        },


        {text: "بیشتر", align: "center", value: "actions", sortable: false},
      ],

      selectedItem: {},
    }
  },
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
    // ...mapGetters({
    //   ticket: "tickets/getAllTicketState",
    // }),
  },
  async asyncData(ctx) {
    try {
      const page = +(ctx.route.query.page) || 1
      const {data} = await ctx.$axios.get(`/ticket?page=${page}&limit=30`)
      await ctx.store.dispatch("tickets/getAllTicket", data)
      return {
        ticket: data
      }
    } catch (e) {
      console.log(e)
    }
  },
  methods: {
    async editing(item) {
      this.selectedItem = item
      this.title = this.selectedItem.title
      this.editDialog = true
    },

    async deleteItem(item) {
      this.selectedItem = {...item}
      this.dialogDelete = true
    },

    async showComment(item) {
      this.textDialog = true
      this.selectedItem = item
    },
    async deleteTicket() {
      try {
        await this.$store.dispatch(
            "tickets/deleteTicket",
            this.selectedItem._id
        )
        this.dialogDelete = false
      } catch (e) {
        console.log(e)
      }
    },
    closeDelete() {
      this.dialogDelete = false
      this.selectedItem = {}
    },
  },
}
</script>
