<template>
  <div>

    <div class="mb-8">
      <v-tabs
          v-model="tab"
          centered
          icons-and-text
      >
        <v-tabs-slider></v-tabs-slider>
        <v-tab exact to="/exams/exam">
          سوالات تستی
          <v-icon color="red">mdi-chat-question</v-icon>
        </v-tab>
        <v-tab exact to="/exams/quiz">
          سوالات تشریحی
          <v-icon color="red">mdi-help-network</v-icon>
        </v-tab>
      </v-tabs>
    </div>
    <v-container fluid>

      <v-row>
        <v-col cols="12" v-for="(quiz,index) of quizzes.data" :key="quiz._id">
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
                ({{ $moment(quiz.createdAt, "YYYYMMDD").fromNow() }})
              </v-card-subtitle>
              <v-card-text align="center" class="font-weight-bold indigo--text ">
                <v-icon :color="hover?'teal lighten-2':'teal darken-1'">mdi-cloud-circle</v-icon>
                {{ !quiz.teacher.isAdmin ? quiz.teacher.email : "ادمین" }}
              </v-card-text>
              <v-card-text class="font-weight-bold font-italic">
                <v-icon :color="hover?'teal lighten-2':'teal darken-1'">mdi-translate</v-icon>
                برای زبان :
                {{ quiz.lang.title }}
              </v-card-text>
              <v-divider/>
              <v-card-text>
                {{ quiz.title }}
              </v-card-text>

              <v-card-text v-if="!quiz.isUploady" v-html="quiz.question">
              </v-card-text>
              <a v-else :href="`${imdurl}/${quiz.questionPdf}`">
                <v-icon color="red">mdi-adobe-acrobat</v-icon>
                لینک دانلود PDF

              </a>

              <v-card-actions>
                <v-spacer/>
                <!--                <v-hover v-slot="{ hover }">-->
                <!--                  <v-btn @click="checkItem(quiz)" small text :elevation="hover?2:20" color="success">-->
                <!--                    edit-->
                <!--                    <v-icon :color="hover?'green lighten-2':'green'" small>mdi-pen</v-icon>-->
                <!--                  </v-btn>-->
                <!--                </v-hover>-->
                <!--                <v-hover v-slot="{ hover }">-->

                <!--                  <v-btn @click="deleteItem(quiz._id)" :elevation="hover?2:20" small text color="red">-->
                <!--                    delete-->
                <!--                    <v-icon small :color="!hover?'red':'red lighten-2'">{{-->
                <!--                        !hover ? "mdi-delete" : "mdi-delete-empty"-->
                <!--                      }}-->
                <!--                    </v-icon>-->
                <!--                  </v-btn>-->
                <!--                </v-hover>-->

              </v-card-actions>

            </v-card>
          </v-hover>
        </v-col>

      </v-row>
      <!--      <v-dialog width="500" v-model="editDialog">-->
      <!--        <editExamInp @close="edit" :quiz="selectedItem"/>-->
      <!--      </v-dialog>-->
      <!--      <v-dialog width="500" v-model="deleteDialog">-->
      <!--        <v-card width="500">-->
      <!--          <v-card-title>ایا مطمعا هستید میخاهید این سوال را پاک کنید؟</v-card-title>-->
      <!--          <v-card-actions>-->
      <!--            <v-spacer/>-->
      <!--            <v-btn text outlined @click="deleteComment" color="success">بله</v-btn>-->
      <!--            <v-btn text outlined color="error" @click="deleteDialog=false">خیر</v-btn>-->
      <!--            <v-spacer/>-->
      <!--          </v-card-actions>-->
      <!--        </v-card>-->
      <!--      </v-dialog>-->

    </v-container>
    <div class="text-center">
      <v-pagination
          @click="add=false"
          v-model="page"
          :length="quizzes.end"
          :total-visible="7"
      ></v-pagination>
    </div>
  </div>
</template>

<script>
import {mapGetters} from "vuex";

export default {
  name: "quiz",
  watchQuery: true,
  data() {
    return {
      imdurl: process.env.imgUrl,
      tab: false
    }
  },
  async asyncData(ctx) {
    const page = +(ctx.route.query.page || 1)
    try {
      const {data} = await ctx.$axios.get(`/quiz/query/search?page=${page}&limit=24`)

      let quizzes = data
      return {
        quizzes
      }
    } catch (e) {
      await Promise.reject(e)
    }
  },
  computed: {
    ...mapGetters({
      clubs: 'club/getClubState',
    }),

    page: {
      get() {
        return +this.$route.query.page
      },
      set(val) {
        this.$router.push({
          name: this.$route.name,
          query: {page: val},
        })
      },
    },
  }
}
</script>

<style scoped>
a {
  text-decoration: none;
}

</style>