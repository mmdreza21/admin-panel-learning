<template>
  <div>
    <v-data-table
        :headers="headers"
        :items="lang"
        sort-by="title"
        class="elevation-1"
        dir="ltr"
    >
      <template v-slot:top>
        <v-toolbar flat>
          <v-divider class="mx-4" inset vertical></v-divider>
          <v-spacer></v-spacer>
          <AddLang/>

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
          <v-btn color="blue darken-1" text @click="deleteCountry">حذف کردن</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog temporary v-model="editDialog" max-width="600px">
      <v-card dir="ltr" :loading="loading" class="pa-6">
        <v-form
            dir="ltr"
            ref="form"
            v-model="valid"
            lazy-validation
            @submit.prevent="sendprods()"
        >
          <h2 class="titel-form">
            <span class="display-1 font-weight-light green--text mb-2">
              update language <v-icon color="green">mdi-translate</v-icon>
            </span>
          </h2>
          <v-card-text>

            <v-row>
              <v-col cols="12">
                <v-text-field
                    v-model="title"
                    label="title of language"
                    required
                    :rules="textRules"
                    prepend-inner-icon="mdi-text"
                    success
                    reverse
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-select
                    dir="ltr"
                    v-model="level"
                    :items="levelItem"
                    label="level of language"
                    required
                    :item-text="level"
                    :item-value="level"
                    :rules="catRules"
                    prepend-inner-icon="mdi-school"
                    success
                    reverse
                    hide-details
                ></v-select>
              </v-col>

              <v-col align="center" cols="12">
                <v-spacer></v-spacer>
                <h3 class="full-title">
                  full title : {{ `${title} ${level}` }}
                </h3>
                <v-spacer></v-spacer>

              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn @click="editDialog = false" large color="red darken-1" text>
              <v-icon> mdi-close-box-multiple</v-icon>
              لغو
            </v-btn>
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
    <v-dialog v-model="flagDialog" max-width="400">
      <v-img max-width="400" :src="`${imdurl}/${flagPath}`"/>
    </v-dialog>
  </div>
</template>

<script>
import AddLang from "~/components/language/AddLang"
import {mapGetters} from 'vuex'

export default {
  middleware: ['auth', 'lang'],
  components: {AddLang},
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
      imdurl: process.env.imgUrl,
      flagPath: "",
      dialog: false,
      flagDialog: false,
      dialogDelete: false,
      headers: [
        {
          text: "language title",
          align: "center",

          value: "title",
        },
        {
          text: "language level",
          align: "center",
          value: "level",
        },
        {
          text: "language full title",
          align: "center",
          value: "fullTitle",
        },

        {text: "Actions", align: "center", value: "actions", sortable: false},
      ],
      selectedItem: {},
      title: "",
      level: "",
      levelItem: ["A1", "A2", "B1", "B2", "C1", "C2"],
      fullTitle: "",
    }

  },

  computed: {
    ...mapGetters({
      lang: "language/getLanguageState",
    })
  },

  methods: {
    async editing(item) {
      this.editDialog = true
      this.selectedItem = item
      this.title = this.selectedItem.title
      this.level = this.selectedItem.level

    },
    async sendprods() {
      try {
        const json = {
          title: this.title,
          level: this.level,
          fullTitle: `${this.title} ${this.level}`,
        }
        const {data} = await this.$axios.put(`/lang/${this.selectedItem._id}`, json)
        await this.$store.dispatch(`language/editLanguage`, data)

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
        await this.$store.dispatch('language/deleteLanguage', this.selectedItem._id)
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