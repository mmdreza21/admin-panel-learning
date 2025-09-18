<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-12">
          <v-card-title>
            دانش آموزان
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
              :items="teachers.data"
              :search="search"
          >

            <template v-slot:[`item.actions`]="{ item }">
              <v-btn x-small @click.stop="getItemFiscal(item)" text color="primary"
              >جدول تراکنش ها
              </v-btn>
              <v-btn x-small :to="`/student/${item._id}`" text color="warning"
              >جزئیات کاربر
              </v-btn>
            </template>
          </v-data-table>
          <!-- adasdasdasdadddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd-->
          <v-dialog v-model="fiscalDialog">
            <v-card>
              <v-card elevation="5" class="pa-10 table-cart ">
                <v-simple-table light class="table pa-15" dense>
                  <template v-slot:default>
                    <thead>
                    <tr>
                      <td align="center">ردیف</td>
                      <td align="center">مبلغ</td>
                      <td align="center">توضیحات تراکنش</td>
                      <td align="center">پرداخت شده توسط</td>
                      <td align="center">واریز/برداشت</td>
                    </tr>
                    </thead>

                    <tbody class="mr-3" align="center">

                    <tr v-for="(fiscal,index) of fiscalData" :key="fiscal._id">
                      <td>{{ index + 1 }}</td>
                      <td>{{ fiscal.payment }}</td>
                      <td>{{ fiscal.description }}</td>
                      <td>{{ fiscal.byWallet ? " حساب کیف پول کاربر" : " کارت بانکی" }}</td>
                      <td>{{ fiscal.withdrawal ? " برداشت شده از حساب سایت" : "واریز شده به حساب سایت" }}</td>
                    </tr>

                    </tbody>

                  </template>
                </v-simple-table>

              </v-card>
            </v-card>
          </v-dialog>
        </v-card>
      </v-col>

    </v-row>
    <!--dialog-->

  </v-container>
</template>
<script>
export default {


  props: {
    teachers: {type: Object},
    headText: String,
  },

  data() {
    return {
      payment: "",
      description: "",
      fiscalDialog: false,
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

        {align: "center", text: "موجودی(تومان)", value: "balance"},
        {text: "تاریخ اخرین تغییر(میلادی)", value: "updatedAt"},
        {
          text: ` بیشتر`,
          value: "actions",
          sortable: false,
          align: "center",
        },
      ],
      selectedItemData: {},
      fiscalData: null
    }
  },

  methods: {

    async getItemFiscal(item) {
      try {
        const {data} = await this.$axios.get(`/fiscal/query?userId=${item._id}`)

        this.fiscalData = data.data
        this.fiscalDialog = true
      } catch (e) {
        console.log(e)
      }


    },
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

.table {
  /*color: #41b883;*/
  background-color: #91ffb0;
  background-image: linear-gradient(90deg, #91ffb0 36%, #a9e0ff 80%);


}

.table-cart {
  background-color: #91ffb0;
  background-image: linear-gradient(90deg, #91ffb0 36%, #a9e0ff 80%);


}

td {
  border: #35495e solid 1px;
}
</style>