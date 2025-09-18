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
          <v-icon>mdi-translate</v-icon>
          add language
        </v-btn>
      </template>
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
              add new language <v-icon color="green">mdi-translate</v-icon>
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
      title: "",
      level: "",
      levelItem: ["A1", "A2", "B1", "B2", "C1", "C2"],
      fullTitle: "",
    }
  },
  methods: {

    async sendprods() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()
      try {
        const json = {
          title: this.title,
          level: this.level,
          fullTitle: `${this.title} ${this.level}`,
        }
        const {data} = await this.$axios.post("/lang", json)
        this.snackbar = true
        await this.$store.dispatch('language/addLanguage', data)
        this.dialog = false
        this.color = "success"
        this.text = ` new language : (${data.fullTitle})`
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
.full-title {
  color: blue;
}
</style>