<template>
  <v-container class="pa-1">
    <v-row>
      <v-col class="my-15" align="center" cols="12">
        <v-card max-width="800" class="pa-10 m pt-15 justify-center">
          <v-form
            ref="form"
            @submit.prevent="userLogin"
            v-model="valid"
            lazy-validation
          >
            <v-row>
              <v-col cols="12" md="12" sm="12">
                <v-text-field
                  dense
                  prepend-inner-icon="mdi-email"
                  validate-on-blur
                  success
                  v-model="login.email"
                  :rules="emailRules"
                  label="ایمیل "
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="12" sm="12">
                <v-text-field
                  :append-icon="show4 ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="passRules"
                  :type="show4 ? 'text' : 'password'"
                  prepend-inner-icon="mdi-lock"
                  dense
                  success
                  name="input-10-2"
                  label="کلمه ی عبور"
                  v-model="login.password"
                  @click:append="show4 = !show4"
                ></v-text-field>
              </v-col>
            </v-row>

            <v-row class="mt-8 justify-center">
              <v-btn
                :disabled="!valid"
                color="success"
                class="mr-4"
                type="submit"
                @click="validate"
              >
                ورود
              </v-btn>
            </v-row>
          </v-form>
        </v-card>
        <v-snackbar dark color="red" top v-model="snackbar" :timeout="timeout">
          {{ text }}
        </v-snackbar>
      </v-col>
    </v-row>
  </v-container>
</template>


<script>
export default {
  layout: "login",
  data: () => ({
    show4: false,
    snackbar: false,
    text: "",
    timeout: 4000,
    valid: false,

    login: {
      email: "",
      password: "",
    },
    emailRules: [
      (v) => !!v || " ",
      (v) => /.+@.+\..+/.test(v) || "E-mail must be valid",
    ],
    password: "",
    passRules: [(v) => !!v || ""],
  }),

  methods: {
    async userLogin() {
      try {
        let response = await this.$auth
          .loginWith("local", { data: this.login })
          .then(() => {
            this.$router.push("/")
          })
      } catch (err) {
        this.snackbar = true

        this.text = err.response.data
      }
    },
    validate() {
      this.$refs.form.validate()
    },
  },
}
</script>

<style scoped>
.ancer {
  text-decoration: none;
}
</style>