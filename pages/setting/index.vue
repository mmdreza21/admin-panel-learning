<template>
  <div>
    <settingTab/>
  </div>
</template>

<script>
import settingTab from '@/components/setting/settingTab'

export default {
  components: {settingTab},
  data() {
    return {
      tab: null,
      items: [
        {text: 'عکس های بزرگ اصلی', to: 'setting/sliders'},
        {text: 'اسلایدر ها', to: 'setting/aboutUs'},
        {text: 'درباره ما', to: 'setting/topDownPic'},
      ],
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      MainSlider: {image: null, text: ''},
      midSlider: {
        one: {image: null, text: ''},
        two: {image: null, text: ''},
        three: {image: null, text: ''}
      },
      pillsSlide: {
        one: {image: null, text: ''},
        two: {image: null, text: ''},
        three: {image: null, text: ''}
      },

      bottomImage: {image: null, text: ""},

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
        v => (v && v.length <= 3) || 'کمتر از ۳ حرف نباشد!',
      ],
      email: '',
      emailRules: [
        v => !!v || 'E-mail is required',
        v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
      ],
      select: null,

      checkbox: false,
    }
  },

  methods: {
    validate() {
      this.$refs.form.validate()
    },
    reset() {
      this.$refs.form.reset()
    },
    resetValidation() {
      this.$refs.form.resetValidation()
    },
  },


}
</script>

<style scoped>

</style>