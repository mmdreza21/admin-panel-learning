<template>
  <v-card class="pa-8">
    <v-form @submit.prevent="submit">
      <v-text-field v-model="title" label="عنوان"/>
      <v-text-field v-model="text" label="متن"/>
      <v-card-actions>
        <v-spacer/>
        <v-btn color="success" type="submit">submit</v-btn>
        <v-spacer/>
      </v-card-actions>
    </v-form>
  </v-card>
</template>

<script>
export default {
  name: "ClubInPut",
  data() {
    return {
      title: "",
      text: "",
      room: "",
      forClass: "",
      classId: ""
    }
  },
  // mounted() {
  //   this.socket = this.$nuxtSocket({
  //     channel: '/adding'
  //   })
  //
  // },
  methods: {
    async submit() {
      try {
        const body = {
          title: this.title,
          text: this.text,
          room: "Practice",
          forClass: false,
        }
        const {data} = await this.$axios.post('/club', body)
      } catch (e) {
        console.log(e)

      }
    }
  }
}
</script>

<style scoped>

</style>