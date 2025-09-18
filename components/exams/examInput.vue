<template>
  <v-card class="pa-8">
    <v-snackbar
        v-model="snackbar"
        :timeout="timeout"
        :color="snackbarColor"
        top
    >
      {{ text }}
    </v-snackbar>
    <v-form ref="form"
            v-model="valid"
            lazy-validation
            @submit.prevent="submit">
      <v-row>
        <v-col cols="6">
          <v-select :rules="textRules" v-model="exam.selectedLang" :items="lang" item-value="_id" item-text="fullTitle"
                    label="زبان"/>
        </v-col>
        <v-col cols="12">
          <v-text-field :rules="textRules" v-model="exam.question" label="صورت سؤال"/>
        </v-col>
        <v-col cols="6">
          <v-text-field :rules="textRules" v-model="exam.answers.A.text" label=" گزینه ۱"/>
        </v-col>
        <v-col cols="6">
          <v-checkbox v-model="exam.answers.A.opt" :label="exam.answers.A.opt?'گزینه صحیح':'گزینه ی اشتباه'"/>
        </v-col>
        <v-col cols="6">
          <v-text-field :rules="textRules" v-model="exam.answers.B.text" label=" گزینه ۲"/>
        </v-col>
        <v-col cols="6">
          <v-checkbox v-model="exam.answers.B.opt" :label="exam.answers.B.opt?'گزینه صحیح':'گزینه ی اشتباه'"/>
        </v-col>
        <v-col cols="6">
          <v-text-field :rules="textRules" v-model="exam.answers.C.text" label=" گزینه ۳"/>
        </v-col>
        <v-col cols="6">
          <v-checkbox v-model="exam.answers.C.opt" :label="exam.answers.C.opt?'گزینه صحیح':'گزینه ی اشتباه'"/>
        </v-col>
        <v-col cols="6">
          <v-text-field :rules="textRules" v-model="exam.answers.D.text" label=" گزینه ۴"/>
        </v-col>
        <v-col cols="6">
          <v-checkbox v-model="exam.answers.D.opt" :label="exam.answers.D.opt?'گزینه صحیح':'گزینه ی اشتباه'"/>
        </v-col>
      </v-row>
      <v-card-actions>
        <v-spacer/>
        <v-btn :disabled="!valid" color="success" type="submit">submit</v-btn>
        <v-spacer/>
      </v-card-actions>
    </v-form>
  </v-card>
</template>

<script>
import {mapGetters} from 'vuex'

export default {

  props: {exams: {type: Object}},
  name: "examInput",
  data() {
    return {
      valid: false,
      textRules: [
        (v) => !!v || "پر کردن این فیلد الزامی است",
        (v) => (v && v.length >= 3) || "توضیحات باید بیشتر از (3) حرف باشد.",
      ],
      exam: {
        selectedLang: '',
        question: '',
        answers: {
          A: {text: '', opt: false},
          B: {text: '', opt: false},
          C: {text: '', opt: false},
          D: {text: '', opt: false}

        }
      },
      text: '',
      snackbar: false,
      timeout: 3000,
      snackbarColor: 'success',
    }
  },
  computed: {
    ...mapGetters({
      lang: "language/getLanguageState",
    })
  },
  methods: {
    async submit() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()

      const reqBody = {
        lang: this.exam.selectedLang,
        question: this.exam.question,
        answers: this.exam.answers
      }
      console.log(reqBody)
      try {
        const {data} = await this.$axios.post('/exam', reqBody)
        this.snackbar = true
        this.text = 'با موفقیت اضافه شد...'
        await this.$nuxt.refresh()
      } catch (e) {
        this.snackbar = true
        this.text = e.response.data
        this.snackbarColor = "error"
        console.log(e)
        // await Promise.reject(e)

      }
    },
    validate() {
      if (!this.$refs.form.validate()) {
        return this.$refs.form.validate()
      }
    },
  }
}
</script>

<style scoped>

</style>