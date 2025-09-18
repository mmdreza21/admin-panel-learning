<template>
  <v-card class="pa-8">
    <v-form ref="form"
            v-model="valid"
            lazy-validation @submit.prevent="submit">
      <v-row>
        <v-col cols="6">
          <v-select :rules="textRules" v-model="selectedLang" :items="lang" item-value="_id"
                    item-text="fullTitle" label="زبان"/>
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
  middleware: ['lang'],
  props: {
    exam: {type: Object}
  },
  name: "editExamInp",
  data() {
    return {

      valid: false,
      textRules: [
        (v) => !!v || "پر کردن این فیلد الزامی است",
        (v) => (v && v.length >= 3) || "توضیحات باید بیشتر از (3) حرف باشد.",
      ],
      selectedLang: this.exam.lang.langId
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
        lang: this.selectedLang,
        question: this.exam.question,
        answers: this.exam.answers
      }
      console.log(reqBody)
      try {
        await this.$axios.put(`/exam/${this.exam._id}`, reqBody)
        this.$emit('close', {text: 'با موفقیت ویرایش شد...', err: false})
        await this.$nuxt.refresh()
      } catch (e) {
        this.snackbar = true
        // this.text = e.response.data
        this.$emit('close', {text: e.response.data, err: true})
        console.log(e)
        // await Promise.reject(e)

      }
    }
  }
}
</script>

<style scoped>

</style>