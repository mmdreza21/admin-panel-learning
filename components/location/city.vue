<template>
  <div>

    <v-data-table
        :headers="headers"
        :items="city"
        sort-by="title"
        class="elevation-1"
        dir="ltr"
    >
      <template v-slot:top>
        <v-toolbar flat>
          <v-toolbar-title>citys</v-toolbar-title>
          <v-divider class="mx-4" inset vertical></v-divider>
          <v-spacer></v-spacer>
          <AddCity/>


        </v-toolbar>
      </template>
      <template v-slot:[`item.actions`]="{ item }">
        <v-hover v-slot="{ hover }">

          <v-icon small color="red" @click="deleteItem(item)"> {{ hover ? "mdi-delete-empty" : "mdi-delete" }}</v-icon>
        </v-hover>


        <v-hover v-slot="{ hover }">
          <v-icon
              @click="editing(item)"
              small
              color="success"
          >{{ hover ? "mdi-pencil-outline" : "mdi-pencil" }}
          </v-icon>
        </v-hover>


      </template>
    </v-data-table>
    <v-dialog v-model="dialogDelete" width="600">
      <v-card width="600">
        <v-card-title class="headline"
        >
          ایا مطمعا هستید میخاهید این ایتم را پاک کنید؟
        </v-card-title
        >
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="closeDelete"
          >لغو
          </v-btn
          >
          <v-btn color="blue darken-1" text @click="deleteCity">حذف کردن</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog temporary v-model="editDialog" max-width="600px">
      <v-card dir="ltr" :loading="loading" class="pa-6">
        <v-form
            @submit.prevent="sendprods()"
            ref="form"
            v-model="valid"
            lazy-validation
        >
          <h2 class="titel-form">
            <span class="display-1 font-weight-light purple--text mb-2">
              add new city
            </span>
          </h2>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                      reverse
                      success
                      v-model="title"
                      label="* name of city"
                      required
                      :rules="textRules"
                      prepend-inner-icon="mdi-timeline-text-outline"
                      primary
                  ></v-text-field>
                </v-col>

              </v-row>
            </v-container>

          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
                type="submit"
                large
                :disabled="!valid"
                color="green darken-1"
                text
            >
              <v-icon> mdi-check-all</v-icon>
              زخیره
            </v-btn>
            <v-spacer></v-spacer>
          </v-card-actions>
        </v-form>
      </v-card>
      <v-snackbar dark :color="color" top v-model="snackbar" :timeout="timeout">
        {{ text }}
      </v-snackbar>
    </v-dialog>

  </div>
</template>

<script>
import AddCity from "~/components/location/AddCity.vue"
import {mapGetters} from 'vuex'

export default {

  components: {AddCity},
  data() {
    return {
      snackbar: false,
      text: "",
      color: "red",
      timeout: 4000,
      loading: false,
      valid: false,

      textRules: [
        (v) => !!v || "this fild is required!",
        (v) => (v && v.length >= 3) || "plese enter atlest(3) caractor!",
      ],

      dialog: false,
      title: "",
      countryId: "",

      editDialog: false,
      dialogDelete: false,
      headers: [
        {
          text: "city title",
          align: "center",

          value: "title",
        },
        {text: "country", align: "center", value: "countryId.title"},

        {text: "Actions", align: "center", value: "actions", sortable: false},
      ],

      selectedItem: {},

    }
  },

  computed: {

    countrys() {
      return this.$store.getters["location/getCountryState"]
    },

    ...mapGetters({
      city: "location/getCityState"
    })
  },


  methods: {
    async editing(item) {
      this.selectedItem = item
      this.title = this.selectedItem.title
      this.editDialog = true
    },
    async sendprods() {
      try {
        const city = {
          title: this.title,
          countryId: this.selectedItem.countryId._id,
        }
        const {data} = await this.$axios.put(`/city/${this.selectedItem._id}`, city)
        await this.$store.dispatch('location/editCity', data)
        this.editDialog = false
        this.snackbar = true
        this.color = "success"
        this.text = `success`
      } catch (e) {

        this.text = e.response.data
        this.loading = true
        this.snackbar = true

        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async deleteItem(item) {
      this.selectedItem = {...item}
      this.dialogDelete = true
    },

    async deleteCity() {
      try {
        await this.$store.dispatch('location/deleteCity', this.selectedItem._id)
        this.dialogDelete = false
      } catch (e) {
        await Promise.reject(e)
      }
    },


    closeDelete() {
      this.dialogDelete = false

    },

    save() {
      if (this.editedIndex > -1) {
        Object.assign(this.books[this.editedIndex], this.editedItem)
      } else {
        this.books.push(this.editedItem)
      }
      this.close()
    },
  },
}
</script>