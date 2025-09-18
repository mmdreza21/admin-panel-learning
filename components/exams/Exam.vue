<template>
  <v-container fluid>
    <v-snackbar
        v-model="snackbar"
        :timeout="timeout"
        :color="snackbarColor"
        top
    >
      {{ text }}
    </v-snackbar>
    <v-row>
      <v-col cols="12" v-for="(exam,index) of exams.data" :key="exam._id">
        <v-hover close-delay="150" v-slot="{ hover }">
          <v-card
              outlined
              :elevation="hover?20:1"
              class="mx-auto pa-8"
              max-width="1000">
            <v-card-subtitle class="font-weight-light font-italic pr-5">
              ({{ (index + 1) }})
              <v-divider class="py-2 px-5 mr-5" vertical></v-divider>
              <v-icon color="teal darken-1" small>mdi-clock-time-nine-outline</v-icon>
              ({{ $moment(exam.createdAt, "YYYYMMDD").fromNow() }})
            </v-card-subtitle>
            <v-card-text align="center" class="font-weight-bold indigo--text ">
              <v-icon :color="hover?'teal lighten-2':'teal darken-1'">mdi-cloud-circle</v-icon>
              {{ !exam.teacher.isAdmin ? exam.teacher.email : "ادمین" }}
            </v-card-text>
            <v-card-text class="font-weight-bold font-italic">
              <v-icon :color="hover?'teal lighten-2':'teal darken-1'">mdi-translate</v-icon>
              برای زبان :
              {{ exam.lang.title }}
            </v-card-text>
            <v-divider/>
            <v-row class="mt-7">
              <v-col cols="12">
                <h3>صورت سوال:</h3>
                <v-card-text>{{ exam.question }}</v-card-text>
                <v-divider/>
              </v-col>
              <v-col cols="12">
                <v-alert dense :color="exam.answers.A.opt?'success':''">
                  <h3> گزینه ۱:</h3>
                  <v-card-text>
                    {{ exam.answers.A.text }}
                  </v-card-text>
                </v-alert>
                <v-divider/>
              </v-col>
              <v-col cols="12">
                <v-alert dense :color="exam.answers.B.opt?'success':''">
                  <h3> گزینه ۲:</h3>
                  <v-card-text>{{ exam.answers.B.text }}</v-card-text>
                </v-alert>
                <v-divider/>
              </v-col>
              <v-col cols="12">
                <v-alert dense :color="exam.answers.C.opt?'success':''">
                  <h3> گزینه ۳:</h3>
                  <v-card-text>{{ exam.answers.C.text }}</v-card-text>
                </v-alert>
                <v-divider/>
              </v-col>
              <v-col cols="12">
                <v-alert dense :color="exam.answers.D.opt?'success':''">
                  <h3> گزینه ۴:</h3>
                  <v-card-text>{{ exam.answers.D.text }}</v-card-text>
                </v-alert>
                <v-divider/>
              </v-col>
            </v-row>
            <v-card-actions>
              <v-spacer/>
              <v-hover v-slot="{ hover }">
                <v-btn @click="checkItem(exam)" small text :elevation="hover?2:20" color="success">
                  edit
                  <v-icon :color="hover?'green lighten-2':'green'" small>mdi-pen</v-icon>
                </v-btn>
              </v-hover>
              <v-hover v-slot="{ hover }">

                <v-btn @click="deleteItem(exam._id)" :elevation="hover?2:20" small text color="red">
                  delete
                  <v-icon small :color="!hover?'red':'red lighten-2'">{{
                      !hover ? "mdi-delete" : "mdi-delete-empty"
                    }}
                  </v-icon>
                </v-btn>
              </v-hover>

            </v-card-actions>

          </v-card>
        </v-hover>
      </v-col>

    </v-row>
    <v-dialog width="500" v-model="editDialog">
      <editExamInp @close="edit" :exam="selectedItem"/>
    </v-dialog>
    <v-dialog width="500" v-model="deleteDialog">
      <v-card width="500">
        <v-card-title>ایا مطمعا هستید میخاهید این سوال را پاک کنید؟</v-card-title>
        <v-card-actions>
          <v-spacer/>
          <v-btn text outlined @click="deleteComment" color="success">بله</v-btn>
          <v-btn text outlined color="error" @click="deleteDialog=false">خیر</v-btn>
          <v-spacer/>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<script>
import editExamInp from "~/components/exams/editexamInp";

export default {
  components: {editExamInp},

  name: "Exam",
  props: {
    exams: {type: Object, required: true}
  },

  data() {
    return {
      snackbarColor: 'success',
      editDialog: false,
      deleteDialog: false,
      selectedItem: {},
      selectedId: '',
      snackbar: false,
      timeout: 3000,
      text: "",
    }
  },
  methods: {
    async deleteItem(id) {
      this.selectedId = id
      this.deleteDialog = true
    },
    async deleteComment() {
      try {
        const {data} = this.$axios.delete(`/exam/${this.selectedId}`)
        this.deleteDialog = false
        await this.$nuxt.refresh()
      } catch (e) {
        await Promise.reject(e)
      }
    },
    checkItem(item) {

      this.selectedItem = {...item}
      this.editDialog = true
    },
    edit(text) {
      this.editDialog = false
      this.snackbar = true
      this.text = text.text
      if (text.err) {
        this.snackbarColor = 'error'
      }
    }
  }
}
</script>

<style scoped>

</style>