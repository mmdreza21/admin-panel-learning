<template>
  <v-container>

    <v-row>
      <v-col>
        <v-alert
            v-if="comments.length===0 && teacherComments.data.length===0"
            dense
            type="info"
        >
          هنوز کامنتی جدید ثبت نشده!
        </v-alert>

      </v-col>
      <v-col v-if="$route.path==='/comments'" cols="12" v-for="comment of comments" :key="comment._id">
        <v-hover v-slot="{ hover }">
          <v-card
              :elevation="hover?20:1"
              class="mx-auto pa-2 "
              max-width="1000">
            <p align="center">
              <v-icon
                  left
                  :color="hover?'red lighten-2':'red'"
              >
                mdi-comment
              </v-icon>
            </p>

            <v-card-text class="font-weight-bold teal--text ">
              <v-icon :color="hover?'teal lighten-2':'teal darken-1'">mdi-comment-bookmark</v-icon>
              ایمیل نظر دهنده : {{ comment.userId.email }}
            </v-card-text>
            <v-card-subtitle class="text-h5 pr-15">
              {{ comment.comment }}
            </v-card-subtitle>
            <v-card-actions>
              <v-spacer/>
              <v-hover v-slot="{ hover }">
                <v-btn @click="checkItem(comment._id)" small text :elevation="hover?2:20" color="success">
                  check
                  <v-icon :color="hover?'green lighten-2':'green'" small>mdi-check</v-icon>
                </v-btn>
              </v-hover>
              <v-hover v-slot="{ hover }">

                <v-btn @click="deleteItem(comment._id)" :elevation="hover?2:20" small text color="red">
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
      <v-col v-if="$route.name==='teacher-id'" cols="12" v-for="comment of teacherComments.data" :key="comment._id">
        <v-hover v-slot="{ hover }">
          <v-card
              :elevation="hover?15:2"
              class="mx-auto pa-5 "
              max-width="1000">
            <p align="center">
              {{ comment.comment.check ? 'checked' : 'unchecked' }}
              <v-icon
                  left
                  :color="comment.check?'green':'red'"
              >
                mdi-comment
              </v-icon>
            </p>
            <v-icon :color="hover?'pink':'info'">mdi-comment-bookmark</v-icon>
            <span class=" "> ایمیل نظر دهنده : {{ comment.comment.userId.email }}</span>
            <v-rating
                color="yellow darken-3"
                background-color="grey darken-1"
                x-small
                half-increments
                :value="comment.rate.rateNum"
                readonly
            ></v-rating>

            <v-card-subtitle class="text-h5 ">
              {{ comment.comment.comment }}
            </v-card-subtitle>
          </v-card>
        </v-hover>
      </v-col>
    </v-row>
    <v-dialog width="500" v-model="checkDialog">
      <v-card width="500" class="pa-5">
        <v-card-title>ایا مطمعا هستید میخاهید این کامنت را چک کنید؟</v-card-title>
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
        <v-card-title>ایا مطمعا هستید میخاهید این کامنت را پاک کنید؟</v-card-title>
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
  props: {
    comments: {type: Array, required: true},
    teacherComments: {type: Object, required: true}
  }

  ,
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
        const {data} = await this.$axios.patch(`/comments/admin/check/${this.selectedItem}`)
        await this.$store.dispatch('comments/editComment', data)
        this.checkDialog = false
      } catch (e) {
        await Promise.reject(e)
      }
    },
    async deleteComment() {
      try {
        await this.$store.dispatch('comments/deleteComment', this.selectedItem)
        this.deleteDialog = false
      } catch (e) {
        await Promise.reject(e)
      }
    }
  },
}

</script>
<style scoped>
.child-cards {
  background: rgb(15, 255, 26);
  background: linear-gradient(90deg, rgba(15, 255, 26, 0.05955885772277658) 11%, rgba(252, 42, 209, 0.02874653279280459) 47%, rgba(72, 248, 243, 0.03995101458552175) 96%);
}
</style>