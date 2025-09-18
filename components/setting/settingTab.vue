<template>
  <v-card color="blue-grey lighten-2" class="px-9 pt-8">


    <v-tabs
        v-model="tab"
        background-color="transparent"
        color="basil"
        grow
    >
      <v-tab
          v-for="item in items"
          :key="item.to"
          exact
          :to="item.to"
      >
        {{ item.text }}
      </v-tab>
    </v-tabs>

  </v-card>
</template>

<script>
export default {
  name: "settingTab",
  data() {
    return {
      tab: null,
      items: [
        {text: 'عکس های بزرگ اصلی', to: '/setting/topDownPic'},
        {text: 'اسلایدر ها', to: '/setting/sliders'},
        {text: 'درباره ما', to: '/setting/aboutUs'},
      ],
    }
  }

}
</script>

<style scoped>

</style>