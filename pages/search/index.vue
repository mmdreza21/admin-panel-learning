<template>
  <v-container grid-list-xs>
    <v-row class="justify-end">
      <v-col cols="12">
        <v-text-field
          v-model="search"
          color="primary"
          placeholder="search"
          prepend-icon="mdi-magnify"
          dense
        >
        </v-text-field>
      </v-col>
      <UsersCard
        :users="users"
        :search-page="searchPage"
        page-bol
        page-name="چکشده"
      />

      <v-col cols="12" md="12" ms="12">
        <div class="text-center">
          <v-pagination
            v-model="page"
            circle
            :length="users.end"
            :total-visible="7"
          ></v-pagination>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  middleware: "auth",
  watchQuery: true,
  computed: {
    search: {
      get() {
        return this.$route.query.search
      },
      set(val) {
        this.$router.push({
          name: this.$route.name,
          query: { search: val, page: 1 },
        })
      },
    },

    page: {
      get() {
        return +this.$route.query.page
      },
      set(val) {
        // this.search()
        this.$router.push({
          name: this.$route.name,
          query: { ...this.$route.query, page: val },
        })
      },
    },
  },

  async asyncData({ query, $axios }) {
    try {
      let page = (+query.page || 1).toString()

      const search = query.search ? `search=${query.search}` : ""
      const res = await $axios.$get(
        `/user/teachers/search?&page=${page}&limit=15&${search}`
      )
      // this.searchPage = true
      return {
        users: { ...res },
        prod: {},
        searchFName: "",
        show: false,
        imdurl: process.env.imgUrl,
        searchPage: false,
      }
    } catch (error) {}
  },
  // methods: {
  //   async searchMethod() {
  //     try {
  //       let page = (+this.$route.query.page || 1).toString()

  //       const search = this.$route.query.search
  //         ? `search=${this.$route.query.search}`
  //         : ""
  //       // const searchFNameInner = this.searchFName ?
  //       const { data } = await this.$axios.get(
  //         `/user/teachers/search?&page=${page}&limit=1&${search}`
  //       )
  //       this.searchPage = true
  //       this.users = data
  //     } catch (e) {
  //       console.error(e)
  //       throw e
  //     }
  //     //   try {
  //     //     let page = (+this.$route.query.page || 1).toString()
  //     //     const search = this.searche || "آ"
  //     //     const {data} = await this.$axios.get(
  //     //         `/book/query/search?searche=${search}&page=${page}&limit=30`
  //     //     )
  //     //     console.log(data)
  //     //
  //     //     this.books = data.data
  //     //     this.prod = data
  //     //   } catch (e) {
  //     //     Promise.reject(e)
  //     //   }
  //   },
  // },
}
</script>

<style scoped>
.title {
  margin: 20px;
}

/* #btn-de {
  border: red solid 1px;
} */
</style>