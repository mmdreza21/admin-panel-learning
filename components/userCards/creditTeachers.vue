<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-12">
          <v-card-title>

            <v-spacer></v-spacer>
            <v-spacer/>
            <v-spacer/>
            <v-spacer/>

            <v-divider class="mx-4" inset vertical></v-divider>
            <v-text-field
                v-model="search"
                label="جستجو"
                single-line
                :append-icon="search!==''?'mdi-close':'mdi-magnify'"
                hide-details
                @click:append="search=''"
            ></v-text-field>
          </v-card-title>
          <v-data-table
              :headers="headers"
              :items="teachers"
              :search="search"
          >

            <template v-slot:[`item.actions`]="{ item }">
              <v-btn @click.stop="selectedItem(item)" text color="primary"
              >تسویه حساب کردن
              </v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>


    </v-row>
    <!--dialog-->
    <v-dialog max-width="600" v-model="dialog">
      <v-card class="pa-5">
        <v-card class="pa-3">
          <p v-if="selectedItemData.cryptoWalletInformation " class="ma-5"><span>نام ارز دیجیتال :</span>
            ({{ selectedItemData.cryptoWalletInformation.coinName }}) </p>
          <p v-if="selectedItemData.cryptoWalletInformation " class="ma-5"><span>ادرس کیف پول ارز دیجیتال :</span>
            ({{ selectedItemData.cryptoWalletInformation.walletAddress }}) </p>
          <p class="ma-5"><span>شماره حساب بانکی :</span> ({{ selectedItemData.bankAccountId }}) </p>
          <p class="ma-5"><span>تراز مالی :</span> ({{ selectedItemData.balance }}) تومان</p>
        </v-card>

        <v-card-text>
          مبلغ مورد نظرتان را وارد کرده سپس با معلم تسویه حساب کنید!
        </v-card-text>
        <v-form ref="form"
                v-model="valid"
                lazy-validation @submit.prevent="fiscalDetail">
          <v-text-field :rules="numRules" class="my-2" label="مبلغ" type="number" hide-details outlined dense
                        v-model="payment"/>
          <v-text-field :rules="textRules" label="توضیحات" type="text" hide-details outlined dense
                        v-model="description"/>
          <v-card-actions>
            <v-spacer/>
            <v-btn type="submit" text color="warning"
            >تسویه حساب شد
              <v-icon>mdi-checkbox-marked</v-icon>
            </v-btn>
            <v-spacer/>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import fiscalDetail from '~/components/fiscal/fiscalDetail'

export default {
  watchQuery: true,
  comments: {fiscalDetail},
  computed: {

    page: {
      get() {
        return +this.$route.query.page
      },
      set(val) {
        this.$router.push({
          name: this.$route.name,
          query: {page: val},
        })
      },
    },
  },

  props: {
    teachers: {type: Array},
    headText: String,
  },

  data() {
    return {
      payment: "",
      description: "",
      search: "",
      valid: false,
      dialog: false,
      numRules: [
        (v) => !!v || "پر کردن این فیلد الزامی است",
        (v) => (v && v.length >= 4) || "مبلغ باید بیشتر از (4) رقم باشد.",
      ],
      textRules: [
        (v) => !!v || "پر کردن این فیلد الزامی است",
        (v) => (v && v.length >= 3) || "توضیحات باید بیشتر از (3) حرف باشد.",
      ],
      headers: [
        {
          text: "ایمیل کاربر",
          align: "center",
          sortable: false,
          value: "email",
        },
        {
          text: "نام کاربر",
          align: "center",
          sortable: false,
          value: "fname",
        },
        {
          text: "نام خانوادگی کاربر",
          align: "center",
          sortable: false,
          value: "lname",
        },
        {
          text: "زبان تدریسی",
          align: "center",
          sortable: false,
          value: "teachingLang.title",
        },
        {align: "center", text: "مبلغ بستانکاری(تومان)", value: "balance"},
        {text: "تاریخ اخرین تغییر(میلادی)", value: "updatedAt"},
        {
          text: ` مدیریت`,
          value: "actions",
          sortable: false,
          align: "center",
        },
      ],
      selectedItemData: {}

    }
  },

  methods: {
    selectedItem(item) {
      this.selectedItemData = item
      this.dialog = true
    },
    async fiscalDetail(item) {
      try {
        const payment = {
          payment: +this.payment,
          description: this.description
        }


        const {data} = await this.$axios.patch(`/fiscal/checkout/${this.selectedItemData._id}`, payment)
        console.log(data)
        this.dialog = false
        await this.$nuxt.refresh()
      } catch (e) {
        console.log(e)
      }
    },

    filter() {
      this.search = this.date
      this.modal = false
      console.log(this.date)

    },

  },
}
</script>


<style scoped>
</style>