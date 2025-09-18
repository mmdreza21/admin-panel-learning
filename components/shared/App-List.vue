<template>
  <v-list>
    <v-list-item v-for="(item, i) in items" :key="i" :to="item.to" router exact>
      <v-list-item-action>
        <v-icon color="teal darken-4">{{ item.icon }}</v-icon>
      </v-list-item-action>
      <v-list-item-content>
        <v-list-item-title v-text="item.title"/>
      </v-list-item-content>
    </v-list-item>
  </v-list>
</template>

<script>
export default {
  data() {
    return {
      itemss: [
        {
          action: "mdi-account-cowboy-hat",

          items: [
            {to: "/fiscal/categorys", title: "دسته بندی ها"},
            {to: "/fiscal/author", title: "نویسنده ها"},
            {to: "/fiscal/publisher", title: "ناشر ها"},
            {to: "/fiscal/translator", title: "مترجم ها"},
          ],
          title: "مدیریت",
        },
      ],

      items: [
        {
          icon: "mdi-check-box-multiple-outline",
          title: "معلم های فعال",
          to: "/",
        },
        {
          icon: "mdi-teach",
          title: "معلم های چک نشده",
          to: "/teacher",
        },
        {
          icon: "mdi-credit-card-multiple-outline",
          title: "معلم های بستانکار",
          to: "/credit",
        },
        {
          icon: "mdi-checkbox-multiple-blank-outline",
          title: "درخواست تایید معلم",
          to: "/teacher/wannaCheck",
        },
        {
          icon: "mdi-school",
          title: "لیست دانش آموزان",
          to: "/student",
        },
        {
          icon: "mdi-map-marker",
          title: "موقیت ها",
          to: "/location",
        },
        {
          icon: "mdi-translate",
          title: "زبان ها",
          to: "/language",
        },
        {
          icon: "mdi-help-box",
          title: "امتحان ها",
          to: "/exams/exam",
        },
        {
          icon: "mdi-comment-outline",
          title: "نظرات",
          to: "/comments",
        },
        {
          icon: "mdi-ticket-account",
          title: " تیکت ها",
          to: "/tickets/newTicket",
        },
        {
          icon: "mdi-cloud-circle",
          title: "انجمن ها",
          to: "/club",
        },
        {
          icon: "mdi-piggy-bank",
          title: " مدیریت مالی",
          to: "/fiscal",
        },
      ],
    }
  },
}
</script>
