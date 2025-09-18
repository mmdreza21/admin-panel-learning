<template>
  <v-row justify="center">
    <v-dialog temporary v-model="dialog" max-width="600px">
      <template v-slot:activator="{ on, attrs }">
        <v-btn
          icon
          absolute
          fixed
          elevation="2"
          left
          fab
          large
          bottom
          color="red accent-4"
          dark
          v-bind="attrs"
          v-on="on"
          class="mb-15"
        >
          <v-icon x-large>mdi-plus-circle-outline</v-icon>
        </v-btn>
      </template>
      <v-card :loading="loading" class="pa-6">
        <v-form
          ref="form"
          v-model="valid"
          lazy-validation
          @submit.prevent="sendprods()"
        >
          <h2 class="titel-form" align="end">
            <span class="display-1 font-weight-light purple--text mb-2">
              ایجاد تخفیف جدید
            </span>
          </h2>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="12">
                  <v-text-field
                    v-model="title"
                    label="* عنوان تخفیف"
                    required
                    :rules="textRules"
                    prepend-icon="mdi-timeline-text-outline"
                    primary
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12" md="12">
                  <v-row>
                    <v-col cols="12">
                      <v-menu
                        ref="menu"
                        v-model="menu"
                        :close-on-content-click="false"
                        :return-value.sync="date"
                        transition="scale-transition"
                        offset-y
                        min-width="auto"
                      >
                        <template v-slot:activator="{ on, attrs }">
                          <v-combobox
                            v-model="date"
                            chips
                            lang="fa"
                            small-chips
                            locale="fa"
                            label="* تاریخ انقضا تخفیف"
                            prepend-icon="mdi-calendar"
                            readonly
                            v-bind="attrs"
                            v-on="on"
                          ></v-combobox>
                        </template>
                        <v-date-picker
                          v-model="date"
                          no-title
                          scrollable
                          lang="fa"
                          locale="fa"
                        >
                          <v-spacer></v-spacer>
                          <v-btn text color="primary" @click="menu = false">
                            Cancel
                          </v-btn>
                          <v-btn
                            text
                            color="primary"
                            @click="$refs.menu.save(date)"
                          >
                            OK
                          </v-btn>
                        </v-date-picker>
                      </v-menu>
                    </v-col>
                    <v-col cols="12" sm="12" md="12">
                      <v-text-field
                        v-model="count"
                        label="* درصد تخفیف"
                        required
                        type="number"
                        :rules="Rules"
                        prepend-icon="mdi-percent-outline"
                        primary
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
            <h3 class="red--text" align="end">
              !فیلد های دارای * نباید خالی باشند
            </h3>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn @click="dialog = false" large color="red darken-1" text>
              <v-icon> mdi-close-box-multiple </v-icon> بستن
            </v-btn>
            <v-btn type="submit" large color="green darken-1" text>
              <v-icon> mdi-check-all </v-icon> ذخیره
            </v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>
    <v-snackbar top :color="color" v-model="snackbar" :timeout="timeout">
      {{ text }}

      <template v-slot:action="{ attrs }">
        <v-btn color="blue" text v-bind="attrs" @click="snackbar = false">
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-row>
</template>


<script>
export default {
  middleware: "auth",
  data() {
    return {
      text: "",
      snackbar: false,
      color: "red",
      timeout: 4000,
      date: undefined,
      menu: false,
      loading: false,
      valid: true,
      Rules: [(v) => !!v || "این فیلد نمیتواند خالی باشد!"],
      textRules: [
        (v) => !!v || "این فیلد نمیتواند خالی باشد!",
        (v) => (v && v.length >= 3) || "باید بیش از (3) کاراکتر داشته باشد!",
      ],
      count: undefined,
      dialog: false,
      title: "",
    }
  },

  methods: {
    async sendprods() {
      if (!this.$refs.form.validate()) return this.$refs.form.validate()

      try {
        const off = {
          name: this.title,
          expierDate: this.date,
          count: this.count,
        }
        this.loading = true
        const { data } = await this.$axios.post("/offercode", off)
        this.$store.dispatch("offers/postOff", data)
        this.snackbar = true
        this.text = `تخفیف با موفقیت اضافه شد`
        this.color = "success"
        this.dialog = false
      } catch (e) {
        this.loading = true
        this.snackbar = true
        this.text = e.response.data
        console.log(e.response.data)
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.titel-form {
  color: "#AA00FF";
  text-align: center;
}
</style>
