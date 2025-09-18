<template>
  <div>
    <settingTab/>
    <v-card class="pa-5 my-5">
      <v-card-title>
        اسلایدر سیاه و سفید
      </v-card-title>
      <v-row>
        <v-col cols="12" xl="4" md="4">
          <sliderSheet opt="midSliderOne"/>
        </v-col>
        <v-col cols="12" xl="4" md="4">
          <sliderSheet opt="midSliderTwo"/>
        </v-col>
        <v-col cols="12" xl="4" md="4">
          <sliderSheet opt="midSliderThree"/>
        </v-col>
      </v-row>
    </v-card>
    <v-card class="pa-5 my-5">
      <v-card-title>
        اسلایدر pills
      </v-card-title>
      <v-row>
        <v-col cols="12" xl="4" md="4">
          <sliderSheet opt="pillsSlideOne"/>
        </v-col>
        <v-col cols="12" xl="4" md="4">
          <sliderSheet opt="pillsSlideTwo"/>
        </v-col>
        <v-col cols="12" xl="4" md="4">
          <sliderSheet opt="pillsSlideThree"/>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script>

import settingTab from '@/components/setting/settingTab'
import sliderSheet from "~/components/setting/sliderSheet";

export default {
  methods: {
    async sendSliders() {
      const formData = new FormData()
      formData.append('image', this.MainSlider.image)
      formData.append("midSlider", this.MainSlider.text)

      const data = await this.$store.dispatch('setting/pathSetting', formData)
      console.log(data)
    }
  },
  components: {settingTab, sliderSheet},
  data() {
    return {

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
    }
  }
}
</script>

<style scoped>

</style>