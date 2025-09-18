<template>
  <v-row justify="center">

    <v-dialog temporary v-model="dialog" max-width="600px">
      <template v-slot:activator="{ on, attrs }">
        <v-btn
            elevation="2"
            color="light-blue lighten-2"

            v-bind="attrs"
            v-on="on"
            class="mb-2"
        >
          <v-icon>mdi-flag-plus</v-icon>
          add country
        </v-btn>
      </template>
      <v-card dir="ltr" :loading="loading" class="pa-6">
        <v-form
            ref="form"
            v-model="valid"
            lazy-validation
            @submit.prevent="sendprods()"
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
                    label="name of country"
                    required
                    :rules="textRules"
                    prepend-inner-icon="mdi-flag-plus"
                    success
                    reverse
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-file-input
                    v-model="flag"
                    color="success"
                    counter
                    label="File input"
                    placeholder="Select your files"
                    prepend-inner-icon="mdi-image"
                    reverse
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
            <v-btn @click="dialog = false" large color="red darken-1" text>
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
  </v-row>
</template>


<script>
export default {
  data() {
    return {
      snackbar: false,
      text: "",
      color: "red",
      timeout: 4000,
      loading: false,

      valid: false,
      catRules: [(v) => !!v || "this fild is required!"],
      textRules: [
        (v) => !!v || "this fild is required!",
        (v) => (v && v.length >= 3) || "plese enter atlest(3) caractor!",
      ],
      dialog: false,
      flag: undefined,
      title: "",
    }
  },
  methods: {

    async sendprods() {
      try {
        const formDate = new FormData()
        const title = this.title
        const image = this.flag
        formDate.append('image', image)
        formDate.append('title', title)

        const {data} = await this.$axios.post("/country", formDate, {
          headers: {
            "Content-Type": "multipart/form-data",
          }
        })
        this.snackbar = true
        await this.$store.dispatch('location/addCountry', data)
        this.dialog = false
        this.color = "success"
        this.text = ` new country : (${data.name})`
      } catch (e) {
        this.snackbar = true
        this.loading = true
        this.text = e.response.data
      } finally {
        this.loading = false
      }
    },
  },
  computed: {},
}
</script>

<style scoped>
/*.titel-form {*/
/*  color: "#AA00FF";*/
/*  text-align: center;*/
/*}*/
</style>