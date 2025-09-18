<template>
  <v-row justify="center">
    <v-dialog temporary v-model="dialog" max-width="600px">
      <template v-slot:activator="{ on, attrs }">
        <v-btn
          @click="getCountry"
          elevation="2"
          left
          color="green darken-1"
          dark
          v-bind="attrs"
          v-on="on"
          class="mb-2"
        >
          <v-icon>mdi-account-plus</v-icon> add Role
        </v-btn>
      </template>
      <v-card :loading="loading" class="pa-6">
        <v-form
          ref="form"
          v-model="valid"
          lazy-validation
          @submit.prevent="sendprods()"
        >
          <h2 class="titel-form">
            <span class="display-1 font-weight-light green--text mb-2">
              add new Role
              <v-icon color="green">mdi-account-plus-outline</v-icon>
            </span>
          </h2>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    v-model="name"
                    label="* name of country"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-flag-plus"
                    success
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-container>
            <h3 class="red--text" align="end">*indicates required field</h3>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn @click="dialog = false" large color="red darken-1" text>
              <v-icon> mdi-close-box-multiple </v-icon> cansel
            </v-btn>
            <v-btn
              type="submit"
              large
              :disabled="!valid"
              color="green darken-1"
              text
            >
              <v-icon> mdi-check-all </v-icon> save
            </v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>
    <v-snackbar dark :color="color" top v-model="snackbar" :timeout="timeout">
      {{ text }}
    </v-snackbar>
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
      name: "",
      countryId: "",
    }
  },
  methods: {
    getCountry() {
      this.$store.dispatch("location.js/getCountry")
    },
    async sendprods() {
      try {
        const country = {
          name: this.name,
        }
        const { data } = await this.$axios.post("/role", country)

        this.dialog = false
        this.snackbar = true
        this.color = "success"
        this.text = ` new ROLE :   ${data.name}`
      } catch (e) {
        this.loading = true
        this.snackbar = true
        this.text = e.response.data
      } finally {
        this.loading = false
      }
    },
  },
  computed: {
    countrys() {
      return this.$store.getters["location.js/getCuntry"]
    },
  },
}
</script>

<style scoped>
.titel-form {
  color: "#AA00FF";
  text-align: center;
}
</style>