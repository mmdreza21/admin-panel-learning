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
              <v-card class="pa-8 child-cards" elevation="4" shaped height="540">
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
                <p class="ma-5"><span>تراز مالی :</span> ({{ user.balance }}) تومان</p>
                <p class="ma-5" v-if="user.city &&user.country&& user.city !== null&&user.country!==null">
                  <span>   کشور / شهر : </span>{{ user.country.title }} / {{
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

              </v-card>
            </v-col>
            <v-col md="6" cols="12">
              <v-card class="pa-8 child-cards" elevation="4" shaped height="300">
                <div class="ma-5">
                  درباره دانش اموز:
                  <div>
              <span>
           <br/>  {{ user.about }}</span>
                  </div>
                </div>
              </v-card>
            </v-col>
          </v-list-item-content>
        </v-list-item>
      </v-row>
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
        console.log(data)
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