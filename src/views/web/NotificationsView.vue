<template>
   
<table style=" width: 100%;">
    <tr>
        <td style="text-align:center;    font-size: 20px;">{{nolist.title}}</td>
    </tr>
    <tr>
        <td style="text-align:center;">发布时间：{{nolist.publishtime}}&nbsp;&nbsp;</td>
    </tr>
    <tr>
        <td style="text-indent:24px;"><div v-html="nolist.content"></div></td>
    </tr>
</table>




</template>
<script>
import request, { base } from "../../../utils/http";
export default {
  name: "NotificationsView",
  data() {
    return {
          nolist: "",
 

    };
  },
  created() {
    
    this.getDatas();


  },
  methods: {  
    
    //获取列表数据
    getDatas() {
        let id = this.$route.query.id;
        let para = {           
        };
        this.listLoading = true;
        let url = base + "/notifications/get?id=" + id ;
        request.post(url, para).then((res) => {
            this.nolist = res.resdata;
        });
    },    


  },
};
</script>

<style>

</style>



