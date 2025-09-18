<template>
  <v-container>

    <v-card
        class="mx-auto child-cards  "
        align="center"
        elevation="2"
        width="100%"
        height="100%"
    >
      <v-card-text class="mb-2"><h2>{{ user._id }}</h2></v-card-text>

      <v-rating
          color="yellow darken-3"
          background-color="grey darken-1"

          half-increments
          :value="user.avrRate"
          readonly
      ></v-rating>

      <v-row class="align-center">

        <v-col md="12">
          <v-avatar>

          </v-avatar>
        </v-col>
        <v-list-item selectable three-line>
          <v-list-item-content align-center>
            <v-col cols="12">
              <v-card class="pa-8 child-cards" elevation="4" shaped>
                <v-list-item-avatar right size="200">
                  <v-img
                      class="ma-8"
                      :aspect-ratio="16 / 9"
                      max-width="400"
                      alt="profileImage"
                      contain
                      :src="`${
                user.profileImage
                  ? imgUrl +'/' + user.profileImage
                  : require('../../assets/images/download.png')
              }`"
                  >
                  </v-img>
                </v-list-item-avatar>
                <v-list-item-title>
                  نام : {{ user.fname + " " + user.lname }}
                </v-list-item-title>

                <p class="ma-5"><span>ایمیل :</span> {{ user.email }}</p>
                <p class="ma-5"><span>سن :</span> {{ user.age }}</p>
                <p v-if="user.cryptoWalletInformation" class="ma-5"><span>نام ارز دیجیتال :</span>
                  ({{ user.cryptoWalletInformation.coinName }}) </p>
                <p v-if="user.cryptoWalletInformation" class="ma-5"><span>ادرس کیف پول ارز دیجیتال :</span>
                  ({{ user.cryptoWalletInformation.walletAddress }}) </p>
                <p class="ma-5"><span>شماره حساب بانکی :</span> ({{ user.bankAccountId }}) </p>
                <p class="ma-5"><span>تراز مالی :</span> ({{ user.balance }}) تومان</p>
                <p class="ma-5"><span>تعداد دانشجویان :</span> {{ user.students.length }}</p>
                <p class="ma-5" v-if="user.city !== null"><span>   کشور / شهر : </span>{{ user.country.title }} / {{
                    user.city.title
                  }} </p>
              </v-card>
            </v-col>
            <v-col md="6" cols="12">
              <v-card class="pa-8 child-cards" elevation="4" shaped height="300">


                <p class="ma-5">
                  زبان ها:
                  <br>
                  <span v-for="lang of user.langs" :key="lang._id">
             <v-btn class="ma-1" elevation="2" small text>  {{ lang.lang.fullTitle }}</v-btn>
            </span>
                </p>
                <p class="ma-5">
                  کلاس ها:
                  <br>
                  <span v-for="classRoom of user.classes" :key="classRoom._id">
                <v-btn class="ma-1" elevation="2" text small @click="openDialog(classRoom._id)">{{
                    classRoom.title
                  }}</v-btn>
              </span>
                </p>
              </v-card>
            </v-col>
            <v-col md="6" cols="12">
              <v-card class="pa-8 child-cards" elevation="4" shaped height="300">
                <div class="ma-5">
                  درباره معلم:
                  <div>
              <span>
           <br/>  {{ user.about }}</span>
                  </div>
                </div>
              </v-card>
            </v-col>
          </v-list-item-content>
        </v-list-item>
        <v-col v-for="(item,i) in user.degreeImage" class="mb-2" :key="i"
               :md="user.degreeImage.length/12">
          <v-img
              @click="dialogImage(item)"
              class="image "
              :aspect-ratio="16 / 9"
              max-width="200"
              alt="degree image"
              contain
              :src="`${ imgUrl +'/' + item }`"
          >
          </v-img>
        </v-col>
        <v-dialog max-width="800" v-model="dialog3" class="dialog">
          <v-card class="pa-5">
            <v-img max-width="800" :src="`${ imgUrl}/${ degreImage }`"></v-img>
          </v-card>
        </v-dialog>
      </v-row>
      <v-card class="pa-8 child-cards" elevation="4" shaped>
        <v-col>

          <video
              ref="videoPlayer"
              controls
              preload="metadata"
              class="video"
          >
            <source :src="`${imgUrl}/${user.video}`" type="video/mp4"/>
          </video>
        </v-col>

      </v-card>
      <v-row>
        <v-col cols="12" md="6">
          <v-card height="400" class="ma-5  pa-5">
            <v-card-title>
              مدرک اپلود شده ی معلم
            </v-card-title>
            <v-divider class="my-5"/>
            <v-img max-height="300" max-width="300" v-if="user.degreeBadget" :src="`${imgUrl}/${user.degreeBadget}`"/>
            <v-alert v-else type="info">مدرکی اپلود نشده</v-alert>
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card height="400" class="ma-5 pa-5">
            <v-card-title>
              اپلود کردن مدرک برای معلم
            </v-card-title>
            <v-divider class="my-5"/>
            <v-form @submit.prevent="sendBadget" class=" pa-10">
              <v-file-input label="عکس" v-model="image" dense></v-file-input>
              <v-btn color="success" type="submit"> ارسال
              </v-btn>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
      <v-card-actions class="ma-8">
        <v-spacer></v-spacer>
        <v-dialog v-if="!user.checked" v-model="dialog1" width="500">
          <template v-slot:activator="{ on, attrs }">
            <v-hover v-slot="{ hover }">
              <v-btn
                  v-if="!user.checked"
                  button
                  class="mr-2"
                  color="green darken-4"
                  :dark="hover"
                  v-bind="attrs"
                  v-on="on"
              >
                check
                <v-icon>mdi-check-decagram</v-icon>
              </v-btn>
            </v-hover>
          </template>
          <v-card>
            <v-card-title class="headline grey lighten-2">
              ایا میخاهید استاد را چک کنید؟
            </v-card-title>
            <v-card-text class="mt-3">
              <br/>
              بعد ازاین استاد میتواند به فعالیت خود در سایت ادامه دهد.
            </v-card-text>
            <v-card-actions>
              <v-spacer/>
              <v-btn class="mt-5" color="primary" @click="check">
                فعال کردن استاد!
              </v-btn>
              <v-spacer/>

            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-dialog v-else v-model="dialog1" width="500">
          <template v-slot:activator="{ on, attrs }">
            <v-hover v-slot="{ hover }">
              <v-btn
                  button
                  class="mr-2"
                  color="red darken-2"
                  :dark="!hover"
                  v-bind="attrs"
                  v-on="on"
              >
                Uncheck
                <v-icon>mdi-ev-plug-chademo</v-icon>
              </v-btn>
            </v-hover>
          </template>
          <v-card>
            <v-card-title class="headline grey lighten-2">
              ایا میخاهید استاد را غیر فعال کنید؟
            </v-card-title>
            <v-card-text class="mt-3">
              <br/>
              بعد ازاین استاد نمیتواند به فعالیت خود در سایت ادامه دهد.
            </v-card-text>
            <v-card-actions>
              <v-spacer/>
              <v-btn class="mt-5" color="red" @click="uncheck">
                غیر فعال کردن استاد!
              </v-btn>
              <v-spacer/>

            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-spacer></v-spacer>
      </v-card-actions>
      <v-dialog v-model="dialog">
        <classTable :class-details="classDetails"/>
      </v-dialog>

    </v-card>
    <v-card class="mx-auto child-cards pa-5 " elevation="2" shaped>

      <CommentCarts class="mx-auto child-cards  " :teacher-comments="comments" :comments="[]"/>

    </v-card>
  </v-container>
</template>
<script>
import ClassTable from "~/components/data/Class_Table";
import CommentCarts from "~/components/comments/CommentCarts";
import {mapGetters} from 'vuex'

export default {
  components: {CommentCarts, ClassTable},
  props: {
    user: {type: Object, required: true}
  },
  data() {
    return {
      classDetails: {},
      imgUrl: process.env.imgUrl,
      dialog: false,
      dialog1: false,
      dialog3: false,
      degreImage: "",
      image: null
    }
  },
  computed: {
    ...mapGetters({
      comments: "comments/getTeacherCommentsState"
    })
  },
  methods: {
    async sendBadget() {
      try {
        const formData = new FormData()
        formData.append('image', this.image)
        const {data} = await this.$axios.patch(`/user/admin/badget/${this.$route.params.id}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          }
        })

      } catch (e) {
        console.log(e)
      }
    },
    dialogImage(item) {
      this.degreImage = item
      this.dialog3 = true
    },
    async openDialog(id) {
      try {
        const {data} = await this.$axios.get(`class/one/${id}`)
        this.dialog = true
        this.classDetails = data
      } catch (e) {
        await Promise.reject(e)
      }

    },
    async check() {
      try {
        await this.$axios.patch(`/user/admin/check/${this.$route.params.id}`).t
        await this.$router.push("/teacher")
      } catch (e) {
        await Promise.reject(e)
      }
    },
    async uncheck() {
      try {
        await this.$axios.patch(`/user/admin/uncheck/${this.$route.params.id}`)
        await this.$router.push("/")

      } catch (e) {
        await Promise.reject(e)
      }
    },
  }
}
</script>
<style scoped>
@media (max-width: 631px) {
  .video {
    width: 300px !important;;
  }

  .dialog {
    width: 200px;
  }
}

.video {
  width: 600px;
}

.dialog {
  width: 300px;
}

.child-cards {
  background: rgb(15, 255, 26);
  background: linear-gradient(90deg, rgba(15, 255, 26, 0.05955885772277658) 11%, rgba(252, 42, 209, 0.02874653279280459) 47%, rgba(72, 248, 243, 0.03995101458552175) 96%);
}


.image {
  cursor: pointer;
}


</style>