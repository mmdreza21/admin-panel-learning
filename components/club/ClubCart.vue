<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" v-for="(club,index) of clubs" :key="club._id">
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
              <nuxt-link v-if="!club.user.isAdmin"
                         :to="`/${club.user.forTeacher?'teacher':'student'}/${club.user._id}`">
                {{ !club.user.isAdmin ? club.user.email : "ادمین" }}
              </nuxt-link>
              <span v-else>{{ !club.user.isAdmin ? club.user.email : "ادمین" }}</span>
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
                <v-btn @click="checkItem(club._id)" small text :elevation="hover?2:20" color="success">
                  check
                  <v-icon :color="hover?'green lighten-2':'green'" small>mdi-check</v-icon>
                </v-btn>
              </v-hover>
              <v-hover v-slot="{ hover }">

                <v-btn @click="deleteItem(club._id)" :elevation="hover?2:20" small text color="red">
                  delete
                  <v-icon small :color="!hover?'red':'red lighten-2'">{{
                      !hover ? "mdi-delete" : "mdi-delete-empty"
                    }}
                  </v-icon>
                </v-btn>
              </v-hover>

            </v-card-actions>
            <v-card v-if="club.answer.length!==0" outlined class="my-6">
              <v-card-title>
                پاسخ ها
              </v-card-title>
              <v-row>
                <v-col cols="12" v-for="ans of club.answer " :key="ans._id">
                  <v-card-text align="center" class="font-weight-bold indigo--text ">
                    <v-icon :color="hover?'blue lighten-2':'blue darken-1'">mdi-account-circle</v-icon>
                    <nuxt-link v-if="!club.user.isAdmin"
                               :to="`/${club.user.isTeacher?'teacher':'student'}/${club.user._id}`">
                      {{ !club.user.isAdmin ? club.user.email : "ادمین" }}
                    </nuxt-link>
                    <span v-else>{{ !club.user.isAdmin ? club.user.email : "ادمین" }}</span>
                  </v-card-text>
                  <v-card-text align="center" class="font-weight-bold blue-grey--text">
                    {{ ans.text }}
                  </v-card-text>
                  <v-divider/>
                </v-col>
              </v-row>
            </v-card>

          </v-card>
        </v-hover>
      </v-col>
    </v-row>
    <v-dialog width="500" v-model="checkDialog">
      <v-card width="500" class="pa-5">
        <v-card-title>ایا مطمعا هستید میخاهید این پیام را چک کنید؟</v-card-title>
        <v-card-actions>
          <v-spacer/>
          <v-btn @click="check" text outlined color="success">بله</v-btn>
          <v-btn text outlined color="error" @click="checkDialog=false">خیر</v-btn>
          <v-spacer/>
        </v-card-actions>
      </v-card>
    </v-dialog>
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
export default {
  name: "ClubCart",
  props: {
    clubs: {type: Array, required: true}
  },


  data() {
    return {
      selectedItem: "",
      deleteDialog: false,
      checkDialog: false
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
    async check() {
      try {
        const {data} = await this.$axios.patch(`/club/admin/check/${this.selectedItem}`)
        this.checkDialog = false
      } catch (e) {
        await Promise.reject(e)
      }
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

<style>
a {
  text-decoration: none;
}
</style>