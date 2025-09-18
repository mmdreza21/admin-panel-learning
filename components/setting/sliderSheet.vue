<template>
  <v-form
      ref="form"
      v-model="valid"
      lazy-validation
      @submit.prevent="sendSliders(opt)"
  >
    <v-sheet class="pa-5" elevation="2">
      <p align="center">{{ opt }}</p>
      <v-file-input
          v-model="image"
          label="عکس "
          required
      ></v-file-input>
      <v-text-field
          v-model="text"
          
          :rules="textRules"
          label="متن"
          required
      ></v-text-field>
      <v-card-actions class="mt-8">
        <v-spacer/>
        <v-hover v-slot="{ hover }">
          <v-btn type="submit" small text :elevation="hover?2:20" color="success">
            ارسال
            <v-icon :color="hover?'green lighten-2':'green'" small>mdi-check</v-icon>
          </v-btn>
        </v-hover>
        <v-spacer/>
      </v-card-actions>
    </v-sheet>
    <v-card-actions class="mt-8">
      <v-spacer/>
      <v-spacer/>
    </v-card-actions>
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
  </v-form>
</template>

<script>


export default {
  props: {
    opt: {type: String}
  },
  name: "sliderSheet",
  methods: {
    async sendSliders(opt) {
      try {


        const formData = new FormData()
        const obj = {
          [this.opt]: this.text,
          image: this.image
        }
        for (let [key, val] of Object.entries(obj)) {
          formData.append(key, val)
          console.log(key)
        }

        const data = await this.$store.dispatch('setting/pathSetting', formData)
        this.snackbar = true
        this.text = this.opt
      } catch (e) {
        console.log(e)
      }
    }
  },

  data() {
    return {
      text: '',
      snackbar: false,
      timeout: 3000,
      image: null,
      valid: true,

      textRules: [
        v => !!v || 'این فیلد الزامی است',
        v => (v && v.length >= 3) || 'کمتر از ۳ حرف نباشد!',
      ],

    }
  }

}
</script>

<style scoped>

</style>