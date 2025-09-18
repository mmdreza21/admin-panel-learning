<template>
  <v-row justify="center">
    <v-dialog temporary v-model="dialog" max-width="600px">
      <template v-slot:activator="{ on, attrs }">
        <v-btn
            elevation="2"
            left
            color="light-blue lighten-2"

            v-bind="attrs"
            v-on="on"
            class="mb-2"
        >
          <v-icon>mdi-map-plus</v-icon>
          add city
        </v-btn>
      </template>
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
                      warning
                      v-model="title"
                      label="name of city"
                      required
                      :rules="textRules"
                      prepend-inner-icon="mdi-timeline-text-outline"
                      primary
                      outlined
                      dense
                  ></v-text-field>
                </v-col>

                <v-col dir="ltr" cols="12" sm="12">
                  <v-select
                      :rules="catRules"
                      item-value="_id"
                      item-text="title"
                      prepend-inner-icon="mdi-earth"
                      :items="countrys"
                      dense

                      outlined
                      v-model="countryId"
                      reverse
                  ></v-select>
                </v-col>
              </v-row>
            </v-container>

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
      title: "",
      countryId: "",
    }
  },
  methods: {

    async sendprods() {
      try {
        const city = {
          title: this.title,
          countryId: this.countryId,
        }

        const {data} = await this.$axios.post("/city", city)
        await this.$store.dispatch('location/addCity', data)
        this.dialog = false
        this.snackbar = true
        this.color = "success"
        this.text = `new city : ${data.title}`
      } catch (e) {
        this.text = e.response.data
        this.loading = true
        this.snackbar = true

        console.log(e)
      } finally {
        this.loading = false
      }
    },
  },
  computed: {
    countrys() {
      return this.$store.getters["location/getCountryState"]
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