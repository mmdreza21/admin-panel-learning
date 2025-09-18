<template>
  <v-card :loading="loading" class="pa-6">
    <v-form
      @submit.prevent="sendprods()"
      ref="form"
      v-model="valid"
      lazy-validation
    >
      <h2 class="titel-form">
        <span class="display-1 purple--text mb-2"> ناشر </span>
      </h2>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12" sm="12" md="12">
              <v-text-field
                v-model="title"
                label="*ناشر"
                dense
                chips
                small-chips
                required
                :rules="textRules"
                prepend-icon="mdi-publish"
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
          <v-icon> mdi-plus </v-icon> ارسال
        </v-btn>
      </v-card-actions>
    </v-form>
    <v-snackbar
      dir="rtl"
      top
      :color="color"
      v-model="snackbar"
      :timeout="timeout"
    >
      {{ text }}

      <template v-slot:action="{ attrs }">
        <v-btn color="blue" text v-bind="attrs" @click="snackbar = false">
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-card>
</template>


<script>
export default {
  data() {
    return {
      items: ["foo", "bar", "fizz", "buzz"],
      values: [],
      value: null,
      snackbar: false,
      text: "",
      color: "red",
      timeout: 4000,
      loading: false,
      valid: false,
      Rules: [(v) => !!v || "this fild is required!"],
      textRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 3) || "باید بیش از (3) کاراکتر داشته باشد!",
      ],

      title: "",
    }
  },
  methods: {
    async sendprods() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()

      try {
        const product = {
          publisher: this.title,
        }
        const { data } = await this.$axios.post("/publisher", product)
        this.$store.dispatch("location.js/sendPublisher", data)
        this.dialog = false
        this.snackbar = true
        this.color = "success"
        this.text = `اضافه شد (${data.publisher} )`
      } catch (e) {
        console.log(e.response.data)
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
