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
            <th><h3> id : {{ fiscal._id }} </h3></th>
          </tr>
          </thead>

          <tbody class="mr-3" align="center">
          <!--          <tr>-->
          <!--            <td><h2> value</h2></td>-->
          <!--            <td><h2> key</h2></td>-->
          <!--          </tr>-->
          <tr>
            <td>مبلغ :</td>
            <td>{{ fiscal.payment }}</td>
          </tr>
          <tr>
            <td>برداشت یا واریز به حساب سایت :</td>
            <td>{{ fiscal.withdrawal ? "برداشت" : "واریز" }}</td>
          </tr>
          <tr>
            <td> توضیحات داینامیک :</td>
            <!--  todo check here some time-->
            <td v-html="fiscal.description"></td>
          </tr>
          <tr>
            <td> وضعیت پرداخت :</td>
            <td>{{ fiscal.verify ? "اتمام شده" : "اتمام نشده" }}</td>
          </tr>
          <tr>
            <td> منبع(byWallet) :</td>
            <td>{{ !fiscal.byWallet ? "از حساب بانکی" : "از کیف پول" }}</td>
          </tr>
          <tr>
            <td>برای معلم / دانش آموز :</td>
            <td>{{ !fiscal.forTeacher ? "دانش آموز" : "معلم" }}</td>
          </tr>
          <tr>
            <td>ایمیل معلم / دانش آموز :</td>
            <td>
              <nuxt-link :to="`/${fiscal.forTeacher?'teacher':'student'}/${fiscal.userId._id}`">{{
                  fiscal.userId.email
                }}
              </nuxt-link>
            </td>
          </tr>
          <tr>
            <td>تاریخ که فیش ایجاد شده</td>
            <td>
              {{
                $moment(fiscal.createdAt, "YYYYMMDD").fromNow()
              }}
            </td>
          </tr>
          <tr>
            <td>تاریخ اخرین تغیر</td>
            <td>
              {{
                $moment(fiscal.updatedAt, "YYYYMMDD").fromNow()
              }}
            </td>
          </tr>

          </tbody>
          <v-divider class="py-8"></v-divider>

          <tbody align="center">
          <tr>
            <td><h2> value</h2></td>
            <td><h2> key</h2></td>
          </tr>
          <tr dir="auto" v-for="(value,key) in fiscal" :key="key">

            <td>{{
                key === "userId" ? value.email : key === "ClassDateArr" ? "اطلاعات در پایین اگر وجود داشت" : value
              }}
            </td>
            <td> {{ key }} :</td>
          </tr>
          </tbody>
        </template>
      </v-simple-table>

      <v-divider class="py-8"></v-divider>
      <v-simple-table class="table pa-5" dense>
        <template v-slot:default>

          <tbody align="center">
          <tr>
            <th>تاریخ کلاس ها س</th>
          </tr>
          <tr v-for="(item,index) of fiscal.ClassDateArr" :key="index">
            <td v-for="(value,key) in item" :key="key">{{ key }} =::::::>>>> {{
                key === "dateObj" ? value.date : value
              }}
            </td>
          </tr>
          </tbody>
        </template>
      </v-simple-table>
    </v-card>
  </v-card>
</template>
<script>
export default {
  name: "fiscalDetail",
  props: {
    fiscal: {type: Object, required: true},
    dialog: {type: Boolean}
  },


  data() {
    return {
      dialog2: this.dialog
    }
  },
  methods: {
    closeDetail() {
      this.$emit('closeDetail')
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