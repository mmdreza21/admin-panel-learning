<template>
  <v-card elevation="5" class="pa-5" outlined>
    <v-card-title>تیکت کاربر:{{ ticket.userId.email }}</v-card-title>
    <v-card-actions>

      <v-btn v-if="!ticket.check" text elevation="5" @click.stop="closeTicket" class="my-5" color="info">
        بستن تیکت
        <v-icon color="success">mdi-close</v-icon>
      </v-btn>
      <v-spacer/>

    </v-card-actions>
    <v-divider class="py-2"></v-divider>
    <v-card class="pa-6" elevation="8">
      <v-card-title>پاسخ جدید</v-card-title>
      <v-form @submit.prevent="submitAnswer" ref="form" v-model="valid" lazy-validation>
        <v-textarea
            label="متن پاسخ"
            cols="50"
            rows="10"
            outlined
            v-model="text"
            :rules="AnswerRules"
        >
        </v-textarea>
        <v-card-actions>
          <v-spacer/>
          <v-btn :disabled="!valid" type="submit" color="success">
            ارسال
          </v-btn>
          <v-spacer/>
        </v-card-actions>
      </v-form>
    </v-card>
    <v-divider class="my-10"></v-divider>
    <v-btn v-if="!ticket.check" elevation="5" @click="$nuxt.refresh()" text class="my-5" color="primary">
      ریفرش کردن
      <v-icon color="red">mdi-refresh</v-icon>
    </v-btn>
    <v-card class="text pa-10">
      <v-card-title class="success--text pb-12 ">
        <v-icon color="success">mdi-reply-all-outline</v-icon>
        جواب ها

      </v-card-title>
      <v-row v-if="ticket.answer.length!==0">
        <v-col cols="12" v-for="answer of ticketsAnswers" :key="answer._id">
          <v-card height="100">
            <div class="px-3">
              <p v-if="answer.userId" class="font-weight-medium primary--text ">
                <v-icon :color="answer.userId.isAdmin ? 'warning' : 'error'">mdi-reply</v-icon>

                {{ answer.userId.isAdmin ? 'شما' : answer.userId.email }}
              </p>
            </div>
            <div class="px-6">
              <p class="font-weight-regular">
                {{ answer.text }}
              </p>
            </div>
          </v-card>
          <v-divider class="my-5"></v-divider>
        </v-col>
      </v-row>
    </v-card>
    <v-divider class="my-10"></v-divider>
    <v-card class="text pa-5">
      <v-card-title class="pb-8">متن اصلی تیکت</v-card-title>
      <div class="pa-1">
        <p class="font-weight-bold">{{ ticket.text }}
        </p>

        <v-divider></v-divider>
        <div v-if="ticket.classDateId && ticket.classDateId!==null ">
          <p>
            تاریخ برگزاری کلاس :
            {{ $moment(ticket.classDateId.date, "YYYYMMDD").fromNow() }}</p>
          <p>
            تاریخ دقیق:
            <span dir="ltr" xml:lang="en">
            ({{ ticket.classDateId.date.split("T")[0] }})----({{ ticket.classDateId.date.split("T")[1] }})
            </span>
          </p>
          <p>
            ایدی کلاس:
            <span dir="ltr" xml:lang="en">
           {{ ticket.classDateId.classRoomId }}
           </span>
          </p>
          <p>
            ایدی معلم:
            {{ ticket.classDateId.teacherId }}
          </p>
          <p>
            حداکثر تعداد کلاس:
            {{ ticket.classDateId.limit }}
          </p>

          <v-btn elevation="24" @click="getFiscal(ticket.classDateId._id)" color="info">
            پیدا کردن فیش
          </v-btn>
        </div>

      </div>
    </v-card>
    <Datatabelss :studentTicket="fiscal"/>
    <v-btn @click="getAllFiscal" color="info">
      پیدا کردن همه فیش های دانش آموز
    </v-btn>

  </v-card>

</template>

<script>
import Datatabelss from "~/components/fiscal/Datatabelss";

export default {
  components: {Datatabelss},
  data() {
    return {
      valid: false,
      text: "",

      fiscal: [],
      AnswerRules: [
        v => !!v || 'متن جواب الزامی است',
        v => (v && v.length >= 3) || 'متن جواب شما باید بیشتر از حرف باشد!'
      ],
    }
  },
  async asyncData(ctx) {
    try {
      const {data} = await ctx.$axios.get(`/ticket/details/${ctx.route.params.id}`)
      const answers = data.answer
      answers.reverse()
      return {
        ticket: data,
        ticketsAnswers: answers,

      }

    } catch (e) {
      await Promise.reject(e)
    }
  },
  methods: {
    async getAllFiscal() {
      try {
        const {data} = await this.$axios.get(`/fiscal/studentsFiscal/${this.ticket.userId._id}`)

        this.fiscal = data
      } catch (e) {
        console.log(e)
      }
    },
    async getFiscal(item) {
      try {
        const {data} = await this.$axios.get(`/fiscal/specialFiscal/${this.ticket.userId._id}?dateId=${item}`)
        this.fiscal = data
      } catch (e) {

        console.log(e)
      }
    },
    async submitAnswer() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()
      try {
        const {data} = await this.$axios.post(`/ticket/answer/${this.$route.params.id}`, {text: this.text})
        data.reverse()
        this.text = ""
        await this.$nuxt.refresh()

      } catch (e) {
        await Promise.reject(e)
      }
    },
    async closeTicket() {
      try {
        await this.$axios.patch(`/ticket/admin/check/${this.$route.params.id}`)
        await this.$router.push('/tickets/newTicket')
      } catch (e) {
        console.log(e)
      }
    }
  },
  name: "index"
}
</script>

<style scoped>

</style>
