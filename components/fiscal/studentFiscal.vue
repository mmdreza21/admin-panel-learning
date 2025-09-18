<template>
  <v-card>
    <v-card flat class="pa-10 table-cart ">
      <v-btn @click="closeDetail" icon fab top right>
        <v-icon>mdi-close</v-icon>
      </v-btn>


      <v-simple-table class="table pa-15" dense>
        <template v-slot:default>
          <thead>
          <tr>
            <th><h3> id : {{ Fiscal._id }} </h3></th>
          </tr>
          </thead>

          <tbody class="mr-3" align="center">
          <!--          <tr>-->
          <!--            <td><h2> value</h2></td>-->
          <!--            <td><h2> key</h2></td>-->
          <!--          </tr>-->
          <tr>
            <td>مبلغ :</td>
            <td>{{ Fiscal.payment }}</td>
          </tr>
          <tr>
            <td>برداشت یا واریز به حساب سایت :</td>
            <td>{{ Fiscal.withdrawal ? "برداشت" : "واریز" }}</td>
          </tr>
          <tr>
            <td> توضیهات داینامیک :</td>
            <td>{{ Fiscal.description }}</td>
          </tr>
          <tr>
            <td> وضعیت پرداخت :</td>
            <td>{{ Fiscal.verify ? "اتمام شده" : "اتمام نشده" }}</td>
          </tr>
          <tr>
            <td> منبع(byWallet) :</td>
            <td>{{ !Fiscal.byWallet ? "از حساب بانکی" : "از کیف پول" }}</td>
          </tr>
          <tr>
            <td>برای معلم / دانش آموز :</td>
            <td>{{ !Fiscal.forTeacher ? "دانش آموز" : "معلم" }}</td>
          </tr>
          <tr>
            <td>ایمیل معلم / دانش آموز :</td>
            <td>
              <nuxt-link :to="`/${Fiscal.forTeacher?'teacher':'student'}/${Fiscal._id}`">{{
                  Fiscal.userId
                }}
              </nuxt-link>
            </td>
          </tr>
          <tr>
            <td>تاریخ که فیش ایجاد شده</td>
            <td>
              {{
                $moment(Fiscal.createdAt, "YYYYMMDD").fromNow()
              }}
            </td>
          </tr>
          <tr>
            <td>تاریخ اخرین تغیر</td>
            <td>
              {{
                $moment(Fiscal.updatedAt, "YYYYMMDD").fromNow()
              }}
            </td>
          </tr>

          </tbody>
        </template>
      </v-simple-table>

      <v-divider class="py-8"></v-divider>
      <v-simple-table class="table pa-5" dense>
        <template v-slot:default>

          <tbody align="center">
          <tr>
            <th>تاریخ کلاس ها</th>
          </tr>
          <tr v-for="(item,index) of Fiscal.ClassDateArr" :key="index">
            <td>{{ index + 1 }}</td>
            <td>{{ item.classPrice }}</td>
            <td>{{ item.payed ? "به معلم پرداخت شده" : "به معلم پرداختت نشده" }}</td>
            <td>{{ $moment(item.dateObj.date, "YYYYMMDD").fromNow() }}</td>
            <td>
              <v-hover v-slot="{ hover }">
                <v-icon @click="deleteTime(item)" small color="red"> {{
                    hover ? "mdi-delete-empty" : "mdi-delete"
                  }}
                </v-icon>
              </v-hover>

            </td>

          </tr>
          </tbody>
        </template>
      </v-simple-table>
    </v-card>
    <v-dialog v-model="dialogDelete" width="600">
      <v-card width="600">
        <v-card-title class="headline"
        >
          ایا مطمعا هستید میخاهید این ایتم را پاک کنید؟
        </v-card-title
        >
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialogDelete=false"
          >لغو
          </v-btn
          >
          <v-btn color="blue darken-1" text @click="deleteDate">حذف کردن</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>
<script>
export default {
  name: 'fiscalDetail',
  props: {
    fiscal: {type: Object, required: true},
    dialog: {type: Boolean}
  },
  data() {
    return {
      dialogDelete: false,
      dialog2: this.dialog,
      selectedItem: {},
      Fiscal: this.fiscal
    }
  },//TODO
  watch: {
    fiscal: function () {
      this.Fiscal = this.fiscal
    }
  },
  methods: {
    deleteTime(item) {
      this.selectedItem = item
      this.dialogDelete = true
      console.log(this.selectedItem)
    },

    closeDetail() {
      this.$emit('closeDetail')
      this.Fiscal = {}
    },


    async deleteDate() {
      try {
        const {data} = await this.$axios.patch(`/Fiscal/return/student/${this.Fiscal._id}?dateId=${this.selectedItem._id}&userId=${this.Fiscal.userId}`)
        this.dialogDelete = false
        this.Fiscal = data
        await this.$nuxt.refresh()
      } catch (e) {
        console.log(e)
      }
    }
  }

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