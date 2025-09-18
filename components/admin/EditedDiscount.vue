<template>
  <v-card :loading="loading" class="pa-6">
    <v-form
      @submit.prevent="sendprods()"
      ref="form"
      v-model="valid"
      lazy-validation
    >
      <h2 class="titel-form">
        <span class="display-1 purple--text mb-2"> ویرایش تخفیف </span>
      </h2>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12" sm="12" md="12">
              <v-text-field
                v-model="price"
                label="*قیمت"
                type="number"
                required
                readonly
                prepend-icon="mdi-currency-usd"
                dense
                outlined
                primary
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="12" md="12">
              <v-text-field
                @input="calculate"
                v-model="off"
                label="* درصد تخفیف"
                required
                :disabled="!isInOff"
                :rules="catRules"
                type="number"
                prepend-icon="mdi-percent"
                dense
                outlined
                primary
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="12" md="12">
              <v-text-field
                :disabled="!isInOff"
                v-model="nprice"
                label="* قیمت کتاب با تخفیف"
                required
                readonly
                prepend-icon="mdi-currency-usd"
                dense
                outlined
                primary
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="12" md="6">
              <v-checkbox
                v-model="isInOff"
                :label="`  دارای تخفیف؟:`"
              ></v-checkbox>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          type="submit"
          large
          block
          :disabled="!valid"
          color="green darken-1"
          text
        >
          <v-icon> mdi-check-all </v-icon> ارسال
        </v-btn>
      </v-card-actions>
    </v-form>
    <v-snackbar top :color="color" v-model="snackbar" :timeout="timeout">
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
import { mapGetters } from "vuex"
export default {
  props: {
    priceP: Number,
    offP: Number,
    isInOffP: Boolean,
    discountedPriceP: Number,
  },
  data() {
    return {
      off: this.offP,
      nprice: this.discountedPriceP,
      price: this.priceP,
      isInOff: this.isInOffP,
      snackbar: false,
      text: "",
      color: "red",
      timeout: 4000,
      loading: false,
      valid: false,
      inputRules: [(v) => !!v || "این فیلد نمیتواند خالی باشد!"],
      textRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 3) || "باید بیش از (3) کاراکتر داشته باشد!",
      ],

      catRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 1) || "باید بیش از (1) کاراکتر داشته باشد!",
      ],
    }
  },

  methods: {
    async sendprods() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()

      const book = {}
      if (this.isInOff) {
        book.discountedPrice = this.nprice
        book.off = this.off
        book.isInOff = true
      } else {
        book.discountedPrice = this.price
        book.off = 0
        book.isInOff = false
      }

      try {
        const { data } = await this.$axios.patch(
          `/book/${this.$route.params.id}`,
          book
        )

        this.$router.push(`/book/${data._id}`)
      } catch (e) {
        this.loading = true
        this.snackbar = true
        console.log(e.response.data)
        this.text = e.response.data
      } finally {
        this.loading = false
      }
    },
    calculate() {
      if (this.isInOff) {
        this.nprice = this.price - (this.price * this.off) / 100
      }
    },
  },

  computed: {
    ...mapGetters({
      authors: "location.js/getAuthor",
      categoris: "location.js/getCat",
      publisher: "location.js/getPublisher",
      translator: "location.js/getTranslator",
    }),
  },
}
</script>

<style scoped>
.titel-form {
  color: "#AA00FF";
  text-align: center;
}
</style>
