<template>
  <v-dialog temporary v-model="editDialog" max-width="600px">
    <template v-slot:activator="{ on, attrs }">

      <v-icon
          v-bind="attrs"
          v-on="on"
          small
          color="success"
      >mdi-pencil-outline
      </v-icon>


    </template>
    <v-card :loading="loading" class="pa-6">
      <v-row justify="center">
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
                    v-model="titles"
                    label="* name of country"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-flag-plus"
                    success

                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-file-input
                    v-model="flag"
                    color="success"
                    counter
                    label="File input"
                    placeholder="Select your files"
                    prepend-icon="mdi-image"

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

            <h3 class="red--text" align="end">*indicates required field</h3>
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
              save
            </v-btn>
          </v-card-actions>
        </v-form>
      </v-row>
    </v-card>
    <v-snackbar dark :color="color" top v-model="snackbar" :timeout="timeout">
      {{ text }}
    </v-snackbar>

  </v-dialog>
</template>


<script>
export default {
  props: {

    selectedItem: {type: Object, required: true}
  },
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
      dialog: false,
      flag: undefined,
      titles: this.selectedItem.title,
    }
  },
  methods: {
    async sendprods() {
      try {
        const formDate = new FormData()
        const title = this.titles
        const image = this.flag
        await formDate.append('image', image)
        await formDate.append('title', title)

        const {data} = await this.$axios.put(`/country/${this.selectedItem._id}`, formDate, {
              headers: {
                "Content-Type": "multipart/form-data",
              }
            }
        )
        await this.$store.dispatch('location/editCountry', data)
        this.dialog = false
        this.snackbar = true
        this.color = "success"
        this.text = ` new country :   ${data.name} please refresh this page`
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