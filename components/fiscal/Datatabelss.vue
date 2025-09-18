<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="mt-12">
          <v-card-title>
            همه فیش های مالی ثبت شده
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
              :items="orders?orders.data:studentTicket"
              :search="search"
              hide-default-footer
          >
            <template v-slot:top>
              <v-toolbar height="80" flat>

                <v-spacer/>

                <v-spacer/>
                <v-spacer/>
                <v-divider class="mx-4" inset vertical></v-divider>
                <v-col
                    cols="12"
                    sm="6"
                    md="4"
                >
                  <v-dialog
                      ref="dialog"
                      v-model="modal"
                      :return-value.sync="date"
                      persistent
                      width="290px"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                          v-model="date"
                          label="Picker in dialog"
                          prepend-icon="mdi-calendar"
                          readonly
                          v-bind="attrs"
                          v-on="on"

                      ></v-text-field>
                    </template>
                    <v-date-picker
                        v-model="date"
                        scrollable
                    >
                      <v-spacer></v-spacer>
                      <v-btn
                          text
                          color="primary"
                          @click="modal = false"
                      >
                        Cancel
                      </v-btn>
                      <v-btn
                          text
                          color="primary"
                          @click="filter"
                      >
                        OK
                      </v-btn>
                    </v-date-picker>
                  </v-dialog>
                </v-col>

              </v-toolbar>
              <v-divider class="my-6"></v-divider>
            </template>
            <template v-slot:[`item.actions`]="{ item }">
              <v-btn @click.stop="fiscalDetail(item)" text color="primary"
              >جزیَیات
              </v-btn
              >
            </template>
            <template v-slot:[`item.withdrawal`]="{ item }">
              <v-chip
              >
                {{ getText(item.pay) }}
              </v-chip>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
      <v-col cols="12" md="12" ms="12">
        <div v-if="orders" class="text-center">
          <v-pagination
              v-model="page"
              circle
              :length="orders?+orders.end:1"
              :total-visible="7"
          ></v-pagination>
        </div>
      </v-col>
    </v-row>
    <!--dialog-->
    <v-dialog persistent max-width="1200" v-model="detail">
      <!--      <div class="table-cart">-->
      <!--        <v-btn @click="closeDetail" icon fab top right>-->
      <!--          <v-icon>mdi-close</v-icon>-->
      <!--        </v-btn>-->
      <!--      </div>-->

      <fiscalDetail @closeDetail="closeDetail2" v-if="orders" :fiscal="selectedItem"/>
      <studentFiscal @closeDetail="closeDetail" v-else :fiscal="selectedItem"/>

    </v-dialog>
  </v-container>
</template>
<script>
import fiscalDetail from '~/components/fiscal/fiscalDetail'
import studentFiscal from '~/components/fiscal/studentFiscal'

export default {
  watchQuery: true,
  components: {fiscalDetail, studentFiscal},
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
    orders: {type: Object},
    studentTicket: {type: Array},
    headText: String,
  },

  data() {
    return {
      date: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
      modal: false,
      detail: false,
      selectedItem: {},
      emptyObj: {},
      search: "",
      dialog: false,
      havedata: false,
      items: [{text: "برداشت شده از سایت ", value: true}, {text: ",واریز شده به سایت ", value: false}],
      headers: [
        {
          text: "کاربر",
          align: "start",
          sortable: false,
          value: "userId.email",
        },
        {text: "مبلغ تراکنش (تومان)", value: "payment"},
        {text: "وضعیت", value: "withdrawal"},
        {text: "تاریخ ایجاد(میلادی)", value: "createdAt"},
        {text: "تاریخ اخرین تغییر(میلادی)", value: "updatedAt"},
        {
          text: ` مدیریت`,
          value: "actions",
          sortable: false,
          align: "center",
        },
      ],


    }
  },

  methods: {
    async fiscalDetail(item) {
      this.selectedItem = item
      this.detail = true
    },


    filter() {
      this.search = this.date
      this.modal = false
      console.log(this.date)

    },

    getText(item) {
      let text = ""
      let forWho = ''
      switch (item.for) {
        case 'Student':
          forWho = 'دانش اموز'
          break
        case 'Teacher':
          forWho = 'معلم'
          break
        case 'Admin':
          forWho = 'سایت'
          break
      }
      if (item.withdrawal) {
        text = ` برداشت شده از حساب ${forWho}`
      } else {
        text = `  واریز شده به حساب ${forWho}`
      }
      // item.withdrawal ? :
      return text
    },
    closeDetail() {
      this.selectedItem = this.emptyObj
      this.detail = false
    },
    closeDetail2() {
      this.detail = false
    }

  },
}
</script>


<style scoped>
.table-cart {
  background-color: #91ffb0;
  background-image: linear-gradient(90deg, #91ffb0 36%, #a9e0ff 80%);


}
</style>