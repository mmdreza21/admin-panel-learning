<template>
  <div>
    <settingTab />

    <v-card class="pa-5 my-5">
      <v-form
        ref="form"
        v-model="valid"
        lazy-validation
        @submit.prevent="sendTopPic"
      >
        <v-card-title> عکس اصلی بالا </v-card-title>
        <v-text-field
          v-model="MainSlider.text"
          :rules="textRules"
          label="متن"
          required
        ></v-text-field>

        <v-file-input
          v-model="MainSlider.image"
          label=" عکس اصلی بالا"
          required
        ></v-file-input>
        <v-card-actions class="mt-8">
          <v-spacer />
          <v-btn :disabled="!valid" color="success" class="mr-4" type="submit">
            send
          </v-btn>
          <v-spacer />
        </v-card-actions>
      </v-form>
    </v-card>

    <v-card class="pa-5 my-5">
      <v-form
        ref="form"
        v-model="valid"
        lazy-validation
        @submit.prevent="sendBottomPic"
      >
        <v-card-title> عکس پایین </v-card-title>
        <v-text-field
          v-model="bottomImage.text"
          :rules="textRules"
          label="متن"
          required
        ></v-text-field>
        <v-file-input
          v-model="bottomImage.image"
          label="عکس پایینی"
          required
        ></v-file-input>
        <v-card-actions class="mt-8">
          <v-spacer />
          <v-btn :disabled="!valid" color="success" class="mr-4" type="submit">
            send
          </v-btn>
          <v-spacer />
        </v-card-actions>
      </v-form>
      <v-snackbar v-model="snackbar" color="success" :timeout="timeout" top>
        {{ text }}

        <template v-slot:action="{ attrs }">
          <v-btn color="red" text v-bind="attrs" @click="snackbar = false">
            بستن
          </v-btn>
        </template>
      </v-snackbar>
    </v-card>
  </div>
</template>

<script>
import settingTab from "@/components/setting/settingTab"

export default {
  components: { settingTab },

  methods: {
    async sendBottomPic() {
      const formData = new FormData()
      formData.append("image", this.bottomImage.image)
      formData.append("bottomImage", this.bottomImage.text)
      const data = await this.$store.dispatch("setting/pathSetting", formData)
      this.snackbar = true
      // <<<<<<< HEAD
      this.text = "با موفقیت اپدیت شد!"
      // console.log(data)
    },
    async sendTopPic() {
      const formData = new FormData()
      formData.append("image", this.MainSlider.image)
      formData.append("MainSlider", this.MainSlider.text)

      const data = await this.$store.dispatch("setting/pathSetting", formData)
      this.snackbar = true
      this.text = "با موفقیت اپدیت شد!"
      // =======
      // this.text = "با موفقیت اپدیت شد"

      // console.log(data)
    },
    async sendTopPic() {
      try {
        const formData = new FormData()
        formData.append("image", this.MainSlider.image)
        formData.append("MainSlider", this.MainSlider.text)

        const data = await this.$store.dispatch("setting/pathSetting", formData)
        this.snackbar = true
        this.text = "با موفقیت اپدیت شد"
      } catch (error) {
        console.log(error)
      }
      // >>>>>>> d1a69074422fe1f5978e354a2f5e71ee454c7259
      // console.log(data)
    },
  },

  data() {
    return {
      MainSlider: { image: null, text: "" },
      text: "",
      snackbar: false,
      bottomImage: { image: null, text: "" },
      timeout: 3000,

      valid: true,
      name: "",
      textRules: [
        (v) => !!v || "این فیلد الزامی است",
        (v) => (v && v.length >= 3) || "کمتر از ۳ حرف نباشد!",
      ],
      email: "",
      emailRules: [
        (v) => !!v || "E-mail is required",
        (v) => /.+@.+\..+/.test(v) || "E-mail must be valid",
      ],
    }
  },
}
</script>

<style scoped>
</style>