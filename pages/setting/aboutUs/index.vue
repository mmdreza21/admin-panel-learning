<template>
  <div>
    <settingTab/>


    <v-card class="pa-5 my-5">
      <v-form
          ref="form"
          v-model="valid"
          lazy-validation
          @submit.prevent="sendDataAboutUs"
      >
        <v-card-title>
          در باره ما
        </v-card-title>
        <v-textarea
            v-model="aboutUs"
            :rules="textRules"
            label="در باره ما"
            required
        ></v-textarea>
        <v-card-actions class="mt-8">
          <v-spacer/>
          <v-btn
              :disabled="!valid"
              color="success"
              class="mr-4"
              type="submit"
          >
            send
          </v-btn>
          <v-spacer/>
        </v-card-actions>
      </v-form>
    </v-card>
    <v-card class="pa-5">
      <v-form
          ref="form"
          v-model="valid"
          lazy-validation
          @submit.prevent="sendContactUs"
      >
        <v-card-title>
          تماس با ما
        </v-card-title>
        <v-text-field
            v-model="contactUs.email"
            :rules="emailRules"
            label="ایمیل"
            required
        ></v-text-field>
        <v-text-field
            v-model="contactUs.phone2"
            :rules="textRules"
            label="تلفن 1"
            required
        ></v-text-field>
        <v-text-field
            v-model="contactUs.phone1"
            :rules="textRules"
            label="تلفن 2"
            required
        ></v-text-field>
        <v-text-field
            v-model="contactUs.address"
            :rules="textRules"
            label="آدرس"
            required
        ></v-text-field>

        <v-card-actions class="mt-8">
          <v-spacer/>
          <v-btn
              :disabled="!valid"
              color="success"
              class="mr-4"
              type="submit"
          >
            send
          </v-btn>
          <v-spacer/>
        </v-card-actions>
      </v-form>
      <v-snackbar
          v-model="snackbar"
          color="success"
          :timeout="timeout"
          top
      >
        {{ text }}

        <template v-slot:action="{ attrs }">
          <v-btn

              color="red"
              text
              v-bind="attrs"
              @click="snackbar = false"
          >
            بستن
          </v-btn>
        </template>
      </v-snackbar>
    </v-card>
  </div>
</template>

<script>
import settingTab from '@/components/setting/settingTab'

export default {
  components: {settingTab},
  methods: {
    async sendDataAboutUs() {
      const body = {
        aboutUs: this.aboutUs,
      }
      const {data} = await this.$store.dispatch('setting/pathSetting', body)
      console.log(data)
      this.snackbar = true
      this.text = data.aboutUs
    },
    async sendContactUs() {
      const body = {
        contactUs: this.contactUs,
      }
      const {data} = await this.$store.dispatch('setting/pathSetting', body)
      console.log(data)
      this.snackbar = true
      this.text = data.contactUs.email

    }

  },
  data() {
    return {
      text: '',
      timeout: 3000,
      snackbar: false,
      aboutUs: "",
      contactUs: {
        phone1: "",
        phone2: "",
        address: "",
        email: ""
      },

      valid: true,
      name: '',
      textRules: [
        v => !!v || 'این فیلد الزامی است',
        v => (v && v.length >= 3) || 'کمتر از ۳ حرف نباشد!',
      ],
      email: '',
      emailRules: [
        v => !!v || 'E-mail is required',
        v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
      ],
    }
  }
}
</script>

<style scoped>

</style>