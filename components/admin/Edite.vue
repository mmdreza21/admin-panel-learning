<template>
  <v-row justify="center">
    <v-dialog temporary v-model="dialog" max-width="600px">
      <template v-slot:activator="{ on, attrs }">
        <v-btn
          icon
          absolute
          fixed
          elevation="2"
          left
          fab
          x-large
          bottom
          color="primary"
          dark
          v-bind="attrs"
          v-on="on"
          class="mb-15"
        >
          <v-icon x-large>mdi-plus-circle-outline</v-icon>
        </v-btn>
      </template>
      <v-card :loading="loading" class="pa-6">
        <v-form
          @submit.prevent="sendprods()"
          ref="form"
          v-model="valid"
          lazy-validation
        >
          <h2 class="titel-form" align="end">
            <span class="display-1 font-weight-light purple--text mb-2">
              ایجاد محصول جدید
            </span>
          </h2>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    reverse
                    v-model="title"
                    label="* عنوان محصول"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-timeline-text-outline"
                    primary
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    prepend-icon="mdi-cash-usd-outline"
                    v-model="price"
                    reverse
                    type="number"
                    :rules="Rules"
                    label="* قیمت "
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    label="* تعداد اولیه"
                    prepend-icon="mdi-file-cabinet"
                    v-model="numInShell"
                    reverse
                    :rules="Rules"
                    required
                    type="number"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-file-input
                    v-model="img"
                    accept="image/*"
                    color="deep-purple accent-4"
                    counter
                    label="تصویر محصول"
                    prepend-icon="mdi-image-album"
                    :show-size="1000"
                  >
                    <template v-slot:selection="{ index, text }">
                      <v-chip
                        v-if="index < 2"
                        color="deep-purple accent-4"
                        dark
                        label
                        small
                      >
                        {{ text }}
                      </v-chip>

                      <span
                        v-else-if="index === 2"
                        class="overline grey--text text--darken-3 mx-2"
                      >
                        +{{ files.length - 2 }} File(s)
                      </span>
                    </template>
                  </v-file-input>
                </v-col>
                <v-col cols="12">
                  <v-textarea
                    :rules="aRules"
                    label="*توضیحات محصول "
                    v-model="about"
                    required
                    prepend-icon="mdi-text-box-multiple-outline"
                    reverse
                  ></v-textarea>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select
                    :items="cat"
                    label="*دسته بندی"
                    v-model="category"
                    required
                    item-value="_id"
                    item-text="title"
                    :rules="Rules"
                    chips
                    prepend-icon="mdi-select-place"
                    append-icon="mdi-cat"
                    reverse
                  ></v-select>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select
                    v-model="tag"
                    :items="['صفحه اول', '  ']"
                    attach
                    reverse
                    prepend-icon="mdi-tag-plus"
                    append-icon="mdi-tag-arrow-down-outline"
                    chips
                    label="تگ"
                    multiple
                  ></v-select>
                </v-col>
              </v-row>
            </v-container>
            <h3 class="red--text" align="end">
              !فیلد های دارای * نباید خالی باشند
            </h3>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn large color="red darken-1" text>
              <v-icon> mdi-close-box-multiple </v-icon> بستن
            </v-btn>
            <v-btn
              :disabled="!valid"
              type="submit"
              large
              color="green darken-1"
              text
              @click="dialog = false"
            >
              <v-icon> mdi-check-all </v-icon> ذخیره
            </v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>
  </v-row>
</template>


<script>
export default {
  props: {},
  data() {
    return {
      loading: false,
      valid: true,
      Rules: [(v) => !!v || "این فیلد نمیتواند خالی باشد!"],
      textRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 3) || "باید بیش از (3) کاراکتر داشته باشد!",
      ],
      aRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 10) || "باید بیش از (10) کاراکتر داشته باشد!",
      ],
      dialog: false,
      title: "",
      img: undefined,
      about: "",
      price: undefined,
      tag: [],
      numInShell: undefined,
      category: "",
      userId: "",
    }
  },
  methods: {
    async sendprods() {
      try {
        const formdata = new FormData()
        const product = {
          title: this.title,
          image: this.img,
          about: this.about,
          price: this.price,
          numInShell: this.numInShell,
          category: this.category,
          userId: this.$auth.user._id,
        }

        for (const [key, value] of Object.entries(product)) {
          formdata.append(key, value)
          this.loading = true
        }
        await this.$store.dispatch("location.js/addProduct", formdata)
      } catch (e) {
        this.loading = true

        console.log(e)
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