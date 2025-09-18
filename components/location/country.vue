<template>
  <div>
    <v-data-table
        :headers="headers"
        :items="country"
        sort-by="title"
        class="elevation-1"
        dir="ltr"
    >
      <template v-slot:top>
        <v-toolbar flat>
          <v-divider class="mx-4" inset vertical></v-divider>
          <v-spacer></v-spacer>
          <AddCountry/>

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

        <v-hover v-slot="{ hover }">
          <v-icon small color="blue" @click="showImage(item)"> {{ hover ? "mdi-flag-outline" : "mdi-flag" }}</v-icon>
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
          <v-btn color="blue darken-1" text @click="deleteCountry">حذف کردن</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog temporary v-model="editDialog" max-width="600px">
      <v-card dir="ltr" :loading="loading" class="pa-6">
        <v-row justify="center">
          <v-form
              ref="form"
              v-model="valid"
              lazy-validation
              @submit.prevent="sendprods"
          >
            <h2 class="titel-form">
            <span class="display-1 font-weight-light green--text mb-2">
              add new country <v-icon color="green">mdi-flag-plus</v-icon>
            </span>
            </h2>
            <v-card-text>

              <v-row>
                <v-col cols="12">
                  <v-text-field
                      v-model="title"
                      label="* name of country"
                      required
                      :rules="textRules"
                      prepend-inner-icon="mdi-flag-plus"
                      success
                      reverse
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-file-input
                      success
                      v-model="flag"
                      color="success"
                      counter
                      reverse
                      label="File input"
                      placeholder="Select your files"
                      prepend-inner-icon="mdi-image"
                      :show-size="1000"
                  >
                    <template v-slot:selection="{ index, text }">
                      <v-chip
                          v-if="index < 2"
                          color="deep-purple accent-4"
                          label
                          small
                      >
                        {{ text }}
                      </v-chip>
                      <span
                          v-else-if="index === 2"
                          class="text-overline grey--text text--darken-3 mx-2"
                      >
        +{{ files.length - 2 }} File(s)
      </span>
                    </template>
                  </v-file-input>
                </v-col>
              </v-row>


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
        </v-row>
      </v-card>
      <v-snackbar dark :color="color" top v-model="snackbar" :timeout="timeout">
        {{ text }}
      </v-snackbar>

    </v-dialog>

    <v-dialog v-model="flagDialog" max-width="400">
      <v-img max-width="400" :src="`${imdurl}/${flagPath}`"/>
    </v-dialog>
  </div>
</template>

<script>
import AddCountry from "~/components/location/AddCountry.vue"
import EditCountry from "~/components/location/EditContry"
import {mapGetters} from 'vuex'

export default {
  components: {AddCountry, EditCountry},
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

      imdurl: process.env.imgUrl,
      flagPath: "",
      dialog: false,
      flagDialog: false,
      dialogDelete: false,
      headers: [
        {
          text: "country title",
          align: "center",
          value: "title",
        },

        {text: "Actions", align: "center", value: "actions", sortable: false},
      ],


      selectedItem: {},
    }

  },

  computed: {
    ...mapGetters({
      country: "location/getCountryState",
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
        const formDate = new FormData()
        const title = this.title
        const image = this.flag
        formDate.append('image', image)
        formDate.append('title', title)
        const {data} = await this.$axios.put(`/country/${this.selectedItem._id}`, formDate, {
              headers: {
                "Content-Type": "multipart/form-data",
              }
            }
        )
        await this.$store.dispatch('location/editCountry', data)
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
    async deleteItem(item) {
      this.selectedItem = {...item}
      this.dialogDelete = true

    },

    async showImage(item) {
      this.flagDialog = true
      this.flagPath = item.flag
    },
    async deleteCountry() {
      try {
        await this.$store.dispatch('location/deleteCountry', this.selectedItem._id)
        this.dialogDelete = false
      } catch (e) {
        console.log(e)
      }
    },
    closeDelete() {
      this.dialogDelete = false
      this.selectedItem = {}
    },
  }
}
</script>