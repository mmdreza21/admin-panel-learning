<template>
  <v-container grid-list-xs>
    <v-alert
      v-if="users.data.length < 1 && searchPage"
      class="align-center"
      dense
      type="info"
    >
      معلمی یافت نشد !
    </v-alert>

    <v-row v-if="users.data.length > 0">
      <v-col v-for="user in users.data" :key="user._id" cols="12" md="6" lg="6">
        <v-hover v-slot="{ hover }">
          <v-card
            :elevation="hover ? 1 : 24"
            class="mx-auto"
            width="800"
            height="250px"
            outlined
          >
            <v-list-item three-line>
              <v-list-item-content>
                <div class="overline mb-6">{{ user._id }}</div>
                <v-list-item-title class="headline">
                  نام : {{ user.fname + " " + user.lname }}
                </v-list-item-title>
                <v-card-subtitle> ایمیل : {{ user.email }}</v-card-subtitle>
                <v-card-subtitle class="subtitle">
                  تلفن : {{ user.phone }}
                </v-card-subtitle>
              </v-list-item-content>
              <v-list-item-avatar>
                <v-img
                  :aspect-ratio="16 / 9"
                  :src="`${
                    user.profileImage
                      ? imdurl + '/' + user.profileImage
                      : require('../../assets/images/download.png')
                  }`"
                >
                </v-img>
              </v-list-item-avatar>
            </v-list-item>
            <v-spacer></v-spacer>
            <v-card-actions class="card-actions">
              <v-spacer />
              <v-hover v-slot="{ hover }">
                <v-btn
                  color="green lighten-1"
                  :dark="hover"
                  :to="`/teacher/${user._id}`"
                >
                  userDitales
                  <v-icon>mdi-card-account-details-star</v-icon>
                </v-btn>
              </v-hover>
              <v-spacer />
            </v-card-actions>
          </v-card>
        </v-hover>
      </v-col>
      <v-col md="12" sm="12">
        <div v-if="!pageBol" class="text-center">
          <v-pagination
            v-model="page"
            :length="users.end"
            :total-visible="7"
          ></v-pagination>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import AddBook from "@/components/admin/AddBook.vue"

export default {
  // watchQuery: true,
  props: {
    users: { type: Object, required: true },
    pageName: String,
    searchPage: { type: Boolean, default: false },
    pageBol: { type: Boolean },
  },
  computed: {
    page: {
      get() {
        return +this.$route.query.page
      },
      set(val) {
        this.$router.push({
          name: this.$route.name,
          query: { page: val },
        })
      },
    },
  },
  components: { AddBook },
  data() {
    return {
      show: false,
      imdurl: process.env.imgUrl,
    }
  },
}
</script>

<style scoped>
.title {
  margin: 20px;
}

.card-actions {
  position: absolute;
  bottom: 0;
}

v-card-text {
}
</style>
