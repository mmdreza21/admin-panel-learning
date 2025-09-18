        <template>
  <v-form
    @submit.prevent="sendprods()"
    ref="form"
    v-model="valid"
    lazy-validation
  >
    <h2 class="titel-form">
      <span class="display-1 purple--text mb-2"> ویرایش کردن مقاله </span>
    </h2>
    <v-card-text>
      <v-container>
        <v-row>
          <v-col cols="12" sm="12" md="12">
            <v-text-field
              v-model="title"
              label="* عنوان مقاله"
              required
              :rules="textRules"
              prepend-icon="mdi-timeline-text-outline"
              dense
              outlined
              primary
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="12" md="12">
            <v-text-field
              v-model="about"
              label="*مقدمه ی مقاله"
              required
              :rules="aboutRules"
              prepend-icon="mdi-timeline-text-outline"
              dense
              counter="150"
              outlined
              primary
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
              v-model="author"
              label="*نویسنده"
              required
              :rules="textRules"
              prepend-icon="mdi-timeline-text-outline"
              dense
              outlined
              primary
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="12">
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
          <v-col cols="12" sm="12">
            <client-only placeholder="loading...">
              <ckeditor-nuxt v-model="contentHolder" :config="editorConfig" />
            </client-only>
          </v-col>
        </v-row>
      </v-container>
    </v-card-text>
    <v-card-actions>
      <v-spacer></v-spacer>
      <v-hover v-slot="{ hover }">
        <v-btn
          :color="hover ? 'success' : 'indigo darken-4'"
          :disabled="!valid"
          type="submit"
          text
          id="btn-de"
        >
          ارسال
          <v-icon>mdi-check-all</v-icon>
        </v-btn>
      </v-hover>
      <v-spacer></v-spacer>
      <v-btn exact to="/article" large :disabled="!valid" color="blue" text>
        <v-icon> mdi-newspaper-variant-multiple-outline </v-icon> صفحه ی مقالات
      </v-btn>
      <v-spacer></v-spacer>
    </v-card-actions>
  </v-form>
</template>

        <script>
export default {
  props: {
    contentHolderP: { type: String },
    titleP: { type: String },
    authorP: { type: String },
    contentP: { type: String },
    aboutP: { type: String },
  },
  components: {
    "ckeditor-nuxt": () => {
      if (process.client) {
        return import("@blowstack/ckeditor-nuxt")
      }
    },
  },
  data() {
    return {
      editorConfig: {
        removePlugins: ["Title"],
        title: {
          placeholder: "h1",
        },
        simpleUpload: {
          uploadUrl: process.env.imgUrl + "/article/iamge",
        },
      },
      contentHolder: this.contentHolderP,
      title: this.titleP,
      author: this.authorP,
      img: undefined,
      about: this.aboutP,
      snackbar: false,
      texts: "",
      valid: false,
      loading: false,
      color: "red",
      timeout: 4000,
      inputRules: [(v) => !!v || "این فیلد نمیتواند خالی باشد!"],
      textRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 3) || "باید بیش از (3) کاراکتر داشته باشد!",
      ],
      aboutRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) =>
          (v && v.length <= 150) || "باید بیش از (150) کاراکتر داشته باشد!",
      ],
    }
  },
  methods: {
    async sendprods() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()

      const formdata = new FormData()

      const book = {
        artImage: this.img,
        about: this.about,
        title: this.title,
        text: this.contentHolder,
        author: this.author,
      }
      for (const [key, value] of Object.entries(book)) {
        formdata.append(key, value)
      }
      try {
        const { data } = await this.$axios.put(
          `/article/${this.$route.params.id}`,
          formdata,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        )

        this.$router.push(`/article/${this.$route.params.id}`)
      } catch (e) {
        this.loading = true
        this.snackbar = true
        this.text = e.response.data
      } finally {
        this.loading = false
      }
    },
  },
}
</script>