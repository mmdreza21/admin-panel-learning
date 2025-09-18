<template>
  <v-container fluid>
    <div class="mb-8">
      <v-tabs
          v-model="tab"
          centered
          icons-and-text
      >
        <v-tabs-slider></v-tabs-slider>
        <v-tab exact to="/club">
          چک نشده ها
          <v-icon>mdi-checkbox-multiple-blank-outline</v-icon>
        </v-tab>
        <v-tab exact to="/club/checked">
          همه ی پیام
          <v-icon>mdi-checkbox-marked-outline</v-icon>
        </v-tab>
      </v-tabs>
    </div>
    <v-row>
      <v-col cols="12" v-for="(club,index) of clubs.data" :key="club._id">
        <v-hover close-delay="150" v-slot="{ hover }">
          <v-card
              :elevation="hover?20:1"
              class="mx-auto pa-3 rounded-l-xl  "
              max-width="1000">
            <v-card-subtitle class="font-weight-light font-italic pr-5">
              ({{ (index + 1) }})
              <v-divider class="py-2 px-5 mr-5" vertical></v-divider>
              <v-icon color="teal darken-1" small>mdi-clock-time-nine-outline</v-icon>
              ({{ $moment(club.createdAt, "YYYYMMDD").fromNow() }})
            </v-card-subtitle>
            <v-card-text align="center" class="font-weight-bold indigo--text ">
              <v-icon :color="hover?'teal lighten-2':'teal darken-1'">mdi-cloud-circle</v-icon>
              {{ !club.user.isAdmin ? club.user.email : "ادمین" }}
            </v-card-text>
            <v-divider/>
            <v-card-text dark class="font-weight-bold blue-grey--text  pa-2">

              عنوان :
              {{ club.title }}

              <v-divider class="py-2 px-5 mr-5" vertical></v-divider>
              اتاق :
              {{ club.room }}
              <v-divider class="py-2 px-5 mr-5" vertical></v-divider>
              کلاس :
              {{ club.forClass && club.classId ? `${club.classId.title}` : "کلاسی نیست" }}


            </v-card-text>
            <v-divider>
            </v-divider>
            <v-card-text align="center" class="font-weight-bold blue-grey--text">
              {{ club.text }}
            </v-card-text>
            <v-card-actions>
              <v-spacer/>
              <v-hover v-slot="{ hover }">
                <v-btn @click="deleteItem(club._id)" :elevation="hover?2:15" small text color="red">
                  delete
                  <v-icon small :color="!hover?'red':'red lighten-2'">{{
                      !hover ? "mdi-delete" : "mdi-delete-empty"
                    }}
                  </v-icon>
                </v-btn>
              </v-hover>
              <v-spacer/>

            </v-card-actions>
          </v-card>
        </v-hover>
      </v-col>
    </v-row>

    <v-dialog width="500" v-model="deleteDialog">
      <v-card width="500">
        <v-card-title>ایا مطمعا هستید میخاهید این پیام را پاک کنید؟</v-card-title>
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
import {mapGetters} from "vuex";

export default {
  name: "ClubCart",
  async asyncData(ctx) {
    try {
      const {data} = await ctx.$axios.get('/club/search')
      await ctx.store.dispatch('club/getAllClub', data)
    } catch (e) {
      await Promise.reject(e)
    }
  },
  mounted() {
    this.socket = this.$nuxtSocket({
      channel: '/clubMsgs'
    })
    this.socket.on('add', (data) => {
      console.log(data)
      switch (data.action) {
        case "create":
          this.$store.dispatch('club/addToAllClub', data.data)
          break
        case "delete":
          this.$store.dispatch('club/deleteFromAllClub', data.data)
          break
      }
    })

  },
  computed: {
    ...mapGetters({
      clubs: 'club/getAllClubState'
    })
  },
  data() {
    return {
      selectedItem: "",
      deleteDialog: false,
      checkDialog: false,
      tab: null
    }
  },
  methods: {
    async checkItem(id) {
      try {
        this.selectedItem = id
        this.checkDialog = true
      } catch (e) {
        console.log(e)
      }
    },
    async deleteItem(id) {
      this.selectedItem = id
      this.deleteDialog = true
    },

    async deleteComment() {
      try {
        const {data} = await this.$axios.delete(`/club/${this.selectedItem}`)
        this.deleteDialog = false
      } catch (e) {
        await Promise.reject(e)
      }
    }
  }
}
</script>

<style scoped>

</style>