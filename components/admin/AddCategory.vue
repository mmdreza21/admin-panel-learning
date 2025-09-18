<template>
  <v-row justify="center">
    <v-dialog temporary v-model="dialog" max-width="600px">
      <template v-slot:activator="{ on, attrs }">
        <v-btn
          elevation="2"
          color="green darken-1"
          dark
          class="mb-2"
          v-bind="attrs"
          v-on="on"
        >
          <v-icon>mdi-stack-overflow</v-icon> add category
        </v-btn>
      </template>
      <v-card :loading="loading" class="pa-6">
        <v-form
          @submit.prevent="sendprods()"
          ref="form"
          v-model="valid"
          lazy-validation
        >
          <h2 class="titel-form">
            <span class="display-1 font-weight-light purple--text mb-2">
              add new category
            </span>
          </h2>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    v-model="titleEnglish"
                    label="* english category"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-timeline-text-outline"
                    primary
                  ></v-text-field>
                </v-col>
                <v-col dir="rtl" cols="12" sm="12" md="12">
                  <v-text-field
                    v-model="titleArabic"
                    label="* التجمع"
                    required
                    reverse
                    :rules="textRules"
                    prepend-icon="mdi-form-textarea"
                    primary
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    v-model="icon"
                    label="* Icon class"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-emoticon-outline"
                    primary
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    v-model="hex"
                    label="* Icon hex"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-xml"
                    primary
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-container>
            <h3 class="red--text" align="end">* indicates required field</h3>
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
        <v-card>
          <v-col cols="12">
            For icon:
            <a target="blank" href="https://fontawesome.com"
              >https://fontawesome.com
            </a>
            <br />
            For hex :
            <a target="blank" href="https://fontawesome.com/cheatsheet"
              >https://fontawesome.com/cheatsheet
            </a>
          </v-col>
        </v-card>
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
      Rules: [(v) => !!v || "this fild is required!"],
      textRules: [(v) => !!v || "this fild is required!"],

      dialog: false,
      titleEnglish: "",
      titleArabic: "",
      icon: "",
      hex: "",
    }
  },
  methods: {
    async sendprods() {
      try {
        const product = {
          titleEnglish: this.titleEnglish,
          titleArabic: this.titleArabic,
          icon: this.icon,
          hex: this.hex,
        }
        const { data } = await this.$axios.post("/cat", product)
        this.dialog = false
        this.snackbar = true
        this.color = "success"
        this.text = `new category : ${data.titleEnglish}`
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
    cat() {
      return this.$store.getters["location.js/getCat"]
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
