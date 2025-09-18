<template>
  <v-row justify="center">
    <v-btn color="#D50000 " @click.stop="dialog = true" text>
      <v-icon>mdi-delete</v-icon> حذف محصول
    </v-btn>
    <v-dialog v-model="dialog" persistent max-width="500">
      <v-card width="800" align="end">
        <v-card-text class="headline">
          <h4>.شما در حال پاک کردن محصول هستید</h4>
        </v-card-text>
        <v-card-text>ایا مطمعا هستید میخاهید محصول را پاک کنید؟</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-spacer></v-spacer>
          <v-btn color="red darken-1" text @click="dialog = false"> نه </v-btn>
          <v-btn color="green darken-1" text @click="delet"> بله </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
export default {
  props: {
    Id: { type: String },
  },
  data() {
    return {
      dialog: false,
    }
  },
  methods: {
    delet() {
      try {
        const ID = this.Id

        this.$store.dispatch("location.js/removeprod", ID)
        this.dialog = false
      } catch (e) {
        console.log(e)
      }
    },
  },
}
</script>