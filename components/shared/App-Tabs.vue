<template>
  <v-tabs class="hidden-xs-only" icons-and-text align-with-title>
    <v-tab exact nuxt to="/"
    ><h3>معلم های چک شده</h3>
      <v-icon :color="!$vuetify.theme.dark? 'teal darken-4':'teal lighten-3'">mdi-check-box-multiple-outline</v-icon>
    </v-tab
    >
    <v-tab exact nuxt to="/teacher"
    ><h3> معلم های چک نشده</h3>
      <v-icon :color="!$vuetify.theme.dark? 'teal darken-4':'teal lighten-3'">mdi-teach</v-icon>
    </v-tab
    >
    <v-tab exact nuxt to="/credit"
    ><h3> معلم های بستانکار</h3>
      <v-icon :color="!$vuetify.theme.dark? 'teal darken-4':'teal lighten-3'">mdi-credit-card-multiple-outline</v-icon>
    </v-tab
    >
    <v-tab exact nuxt to="/student"
    ><h3> لیست دانش اموزان</h3>
      <v-icon :color="!$vuetify.theme.dark? 'teal darken-4':'teal lighten-3'">mdi-school</v-icon>
    </v-tab
    >
    <!--     <v-tab exact nuxt to="/location">-->
    <!--      <h3> موقیت ها</h3>-->
    <!--      <v-icon color="#4A148C">mdi-map-marker-outline</v-icon>-->
    <!--    </v-tab-->
    <!--    >-->
    <!--    <v-tab exact nuxt to="/language">-->
    <!--      <h3>زبان ها</h3>-->
    <!--      <v-icon color="#4A148C">mdi-translate</v-icon>-->
    <!--    </v-tab-->
    <!--    >-->
    <!--    <v-tab exact nuxt to="/comments">-->
    <!--      <h3>نظرات</h3>-->
    <!--      <v-icon color="success">mdi-comment-outline</v-icon>-->
    <!--    </v-tab-->
    <!--    >-->
    <!--    <v-tab exact nuxt to="/tickets/newTicket">-->
    <!--      <h3> تیکت ها</h3>-->
    <!--      <v-icon color="success">mdi-ticket-account</v-icon>-->
    <!--    </v-tab-->
    <!--    >-->
    <!--    <v-tab exact nuxt to="/club">-->
    <!--      <h3> انجمن</h3>-->
    <!--      <v-icon color="success">mdi-cloud-circle</v-icon>-->
    <!--    </v-tab>-->
    <!--        <v-tab exact nuxt to="/fiscal">-->
    <!--          <h3>مدیریت مالی</h3>-->
    <!--          <v-icon color="pink">mdi-piggy-bank</v-icon>-->
    <!--        </v-tab-->
    <!--        >-->
  </v-tabs>
</template>


<script>
export default {}
</script>
