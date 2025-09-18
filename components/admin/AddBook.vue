<template>
  <v-card :loading="loading" class="pa-6">
    <v-form
      @submit.prevent="sendprods()"
      ref="form"
      v-model="valid"
      lazy-validation
    >
      <h2 class="titel-form">
        <span class="display-1 purple--text mb-2"> اضافه کردن کتاب </span>
      </h2>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12" sm="12" md="12">
              <v-text-field
                v-model="title"
                label="* عنوان کتاب"
                required
                :rules="textRules"
                prepend-icon="mdi-timeline-text-outline"
                dense
                outlined
                primary
              ></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-textarea
                v-model="about"
                label="*درباره کتاب"
                required
                :rules="textRules"
                prepend-icon="mdi-timeline-text-outline"
                dense
                outlined
                primary
              ></v-textarea>
            </v-col>
            <v-col cols="12" sm="12" md="6">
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
            <v-col cols="12" sm="12" md="6">
              <v-text-field
                v-model="price"
                label="*قیمت"
                type="number"
                required
                :rules="textRules"
                prepend-icon="mdi-currency-usd"
                dense
                outlined
                primary
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="12" md="6">
              <v-file-input
                v-model="img"
                outlined
                dense
                label="عکس"
                prepend-icon="mdi-paperclip"
              >
                <template v-slot:selection="{ text }">
                  <v-chip small label color="primary">
                    {{ text }}
                  </v-chip>
                </template>
              </v-file-input>
            </v-col>
            <v-col cols="12" sm="12" md="6">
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
              <v-select
                v-model="categorisvalues"
                :items="categoris"
                item-value="_id"
                item-text="category"
                label="  دسته بتدی "
                outlined
                dense
                prepend-icon="mdi-shape"
                chips
                multiple
                small-chips
                :rules="catRules"
              ></v-select>
            </v-col>

            <v-col cols="12" sm="12" md="6">
              <v-autocomplete
                v-model="authorvalues"
                :items="authors"
                item-value="_id"
                item-text="author"
                label="  نویسنده "
                outlined
                dense
                prepend-icon="mdi-auto-fix"
                chips
                small-chips
                :rules="inputRules"
              ></v-autocomplete> </v-col
            ><v-col cols="12" sm="12" md="6">
              <v-autocomplete
                v-model="publishervalues"
                prepend-icon="mdi-publish"
                :items="publisher"
                item-value="_id"
                item-text="publisher"
                label="  ناشر "
                outlined
                dense
                chips
                small-chips
                :rules="inputRules"
              ></v-autocomplete> </v-col
            ><v-col cols="12" sm="12" md="6">
              <v-autocomplete
                v-model="translatorvalues"
                :items="translator"
                label="  مترجم "
                item-value="_id"
                item-text="translator"
                prepend-icon="mdi-google-translate"
                outlined
                dense
                chips
                small-chips
                :rules="inputRules"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" sm="12" md="6">
              <v-checkbox
                v-model="checkbox"
                :label="`  کتاب برتر؟:`"
              ></v-checkbox>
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
          :disabled="!valid"
          color="green darken-1"
          text
        >
          <v-icon> mdi-check-all </v-icon> ارسال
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
import { mapGetters } from "vuex"
export default {
  data() {
    return {
      checkbox: false,
      img: undefined,
      publishervalues: "",
      authorvalues: "",
      translatorvalues: "",
      categorisvalues: [],
      price: undefined,
      off: undefined,
      nprice: null,
      snackbar: false,
      text: "",
      color: "red",
      timeout: 4000,
      loading: false,
      valid: false,
      isInOff: false,
      inputRules: [(v) => !!v || "این فیلد نمیتواند خالی باشد!"],
      textRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 3) || "باید بیش از (3) کاراکتر داشته باشد!",
      ],

      catRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 1) || "باید بیش از (1) کاراکتر داشته باشد!",
      ],
      title: "",
      about: "",
    }
  },
  methods: {
    async sendprods() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()

      const formdata = new FormData()
      let catArray = [...this.categorisvalues]

      const book = {
        title: this.title,
        about: this.about,
        isBest: this.checkbox,
        image: this.img,
        publisherId: this.publishervalues,
        authorId: this.authorvalues,
        translatorId: this.translatorvalues,
        categorysId: catArray,
        price: this.price,
        isInOff: this.isInOff,
      }
      for (const [key, value] of Object.entries(book)) {
        if (key === "categorysId") {
          book.categorysId.forEach((s, i) => {
            formdata.append(`categorysId[${i}]`, s)
          })
        } else {
          formdata.append(key, value)
        }
      }
      if (this.isInOff) {
        formdata.append("off", this.off)
        formdata.append("discountedPrice", this.nprice)
      } else {
        formdata.append("discountedPrice", this.price)
      }
      // console.log(formdata)
      try {
        const { data } = await this.$axios.post("/language", formdata, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })

        this.$router.push(`/addBook/${data._id}`)
      } catch (e) {
        this.loading = true
        this.snackbar = true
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
