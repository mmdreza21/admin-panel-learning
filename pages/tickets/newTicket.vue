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
        :items="ticket"
        sort-by="title"
        class="elevation-1"
    >

      <template v-slot:[`item.actions`]="{ item }">
        <v-icon small v-if="item.needToAnswer" color="success">
          mdi-email-mark-as-unread
        </v-icon>

        <v-hover v-slot="{ hover }">
          <v-icon small color="blue" @click="showComment(item)">
            {{ hover ? "mdi-text" : "mdi-text-box" }}
          </v-icon>
        </v-hover>
        <v-hover v-slot="{ hover }">
          <v-icon small @click="details(item)" color="red">
            {{ hover ? "mdi-account-details" : "mdi-account-details-outline" }}
          </v-icon>
        </v-hover>
      </template>
    </v-data-table>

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

  middleware: [
    "auth",
    async function (ctx) {
      try {
        await ctx.store.dispatch("tickets/getTicket")
      } catch (e) {
        console.log(e)
      }
    },
  ],
  data() {
    return {
      snackbar: false,
      text: "",
      color: "red",
      editDialog: false,
      timeout: 4000,
      loading: false,
      title: "",
      dialog: false,
      textDialog: false,
      tab: null,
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
        // {
        //   text: "وضعیت",
        //   align: "center",
        //   value: "needToAnswer?'نیاز به جواب':'ندارد'",
        // },

        {text: "بیشتر", align: "center", value: "actions", sortable: false},
      ],

      selectedItem: {},
    }
  },

  computed: {
    ...mapGetters({
      ticket: "tickets/getTicketState",
    }),
  },

  methods: {
    async editing(item) {
      this.selectedItem = item
      this.title = this.selectedItem.title
      this.editDialog = true
    },
    async sendprods() {
      try {
        const formDate = new FormData()
        const title = this.title
        const image = this.flag
        formDate.append("image", image)
        formDate.append("title", title)
        const {data} = await this.$axios.put(
            `/ticket/${this.selectedItem._id}`,
            formDate,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
        )
        await this.$store.dispatch("tickets/editTicket", data)
        this.editDialog = false
        this.snackbar = true
        this.color = "success"
        this.text = `success`
      } catch (e) {
        this.snackbar = true
        this.loading = true
        this.text = e.response.data
      } finally {
        this.loading = false
      }
    },
    async details(item) {
      this.$router.push(`/tickets/${item._id}`)
    },

    async showComment(item) {
      this.textDialog = true
      this.selectedItem = item
    },


  },
}
</script>
