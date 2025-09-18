<template>
  <div>
    <v-row>
      <v-col cols="12">
        <div class="mb-8 tab_Div">
          <v-tabs
              v-model="tab"
              centered
              icons-and-text
          >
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
        <v-btn class="ma-8" color="warning" @click="add=!add">
          add
          <v-icon>mdi-plus</v-icon>
        </v-btn>
        <v-expand-transition>
          <examInput v-if="add"/>
        </v-expand-transition>

      </v-col>
      <v-col id="exams" cols="12">
        <Exam :exams="exams"/>
      </v-col>
      <v-col cols="12">

        <div class="text-center">
          <v-pagination
              @click="add=false"
              v-model="page"
              :length="exams.end"
              :total-visible="7"
          ></v-pagination>
        </div>
      </v-col>
    </v-row>


  </div>

</template>

<script>
import Exam from "~/components/exams/Exam";
import examInput from "~/components/exams/examInput";
import {mapGetters} from "vuex";


export default {

  watchQuery: true,
  middleware: ['lang'],

  data() {
    return {
      tab: null,
      add: false
    }
  },
  components: {Exam, examInput},
  async asyncData(ctx) {
    const page = +(ctx.route.query.page || 1)
    try {
      const {data} = await ctx.$axios.get(`/exam?page=${page}&limit=24`)

      let exams = data
      return {
        exams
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

  },


  methods: {}


}
</script>

<style scoped>
.tab_Div {
  background-color: #EEEEEE !important;
}
</style>