<template>
  <v-card>
    <v-card elevation="5" class="pa-10 table-cart ">
      <v-simple-table class="table" dense>
        <template v-slot:default>
          <thead>
          <tr>
            <th><h3> اطلاعات کلاس : {{ classDetails.title }}</h3></th>
          </tr>
          </thead>
          <tbody>
          <tr>
            <td> مدت کلاس</td>
            <td>{{ classDetails.time }}</td>
          </tr>
          <tr>
            <td> تعداد جلسات</td>
            <td>{{ classDetails.lessons }}</td>
          </tr>
          <tr>
            <td> گروهی</td>
            <td>{{ classDetails.isSolo ? "بله" : "خیر" }}</td>
          </tr>
          <tr>
            <td> قیمت جلسات</td>
            <td>{{ classDetails.price }}</td>
          </tr>
          <tr>
            <td> تعداد دانشجویان</td>
            <td>{{ classDetails.students.length }}</td>
          </tr>
          <tr>
            <td> زبان تدریس</td>
            <td>{{ classDetails.lang.title }}</td>
          </tr>
          </tbody>
        </template>
      </v-simple-table>
    </v-card>
  </v-card>
</template>
<script>
export default {
  props: {
    classDetails: {type: Object, required: true},
    dialog: {type: Boolean}
  },
  data() {
    return {
      dialog2: this.dialog
    }
  }

}
</script>

<style scoped>

.table {
  /*color: #41b883;*/
  background: rgb(238, 174, 202);
  background: radial-gradient(circle, rgba(238, 174, 202, 0.30885857761073177) 16%, rgba(148, 187, 233, 0.2528361686471463) 88%);
}

.table-cart {
  background: rgb(238, 174, 202);
  background: radial-gradient(circle, rgba(238, 174, 202, 0.30885857761073177) 16%, rgba(148, 187, 233, 0.2528361686471463) 88%);
}

td {
  border: #35495e solid 1px;
}
</style>