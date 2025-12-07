<template>
   <div style="width:100%;border-bottom: 1px solid #b3d8ff;line-height: 35px;height: 35px;" class="tablelist" v-for="item in nolist" :key="item.annid">
                <div>
                    <div style="width:70%; float:left;"><a style="color: #383838 !important;" :href="'notificationsView?id='+item.annid">{{item.title}}</a></div>
                    <div style="width:25%; float:right;font-size: 14px;">发布时间：{{item.publishtime}}</div>
                </div>

            </div>
            <el-pagination @current-change="handleCurrentChange" :current-page="page.currentPage" :page-size="page.pageSize"
                background layout="total, prev, pager, next, jumper" :total="page.totalCount"
                style="float: right; margin: 10px 20px 0 0"></el-pagination>


</template>
<script>
import request, { base } from "../../../utils/http";
export default {
  name: "NotificationsList",
  data() {
    return {
          page: {
        currentPage: 1, // 当前页
        pageSize: 10, // 每页显示条目个数
        totalCount: 0, // 总条目数
    },
    nolist: "",
 
    };
  },
  created() {
    
    this.getDatas();

  },
  methods: {  
    
    // 分页
    handleCurrentChange(val) {
        this.page.currentPage = val;
        this.getDatas();
    },

    //获取列表数据
    getDatas() {
        let para = {

        };
        this.listLoading = true;
        let url = base + "/notifications/list?currentPage=" + this.page.currentPage+ "&pageSize=" + this.page.pageSize;
        request.post(url, para).then((res) => {
            if (res.resdata.length > 0) {
                this.isPage = true;
            } else {
                this.isPage = false;
            }
            this.page.totalCount = res.count;
            this.nolist = res.resdata;
            this.listLoading = false;
        });
    },    

  },
};
</script>

<style>

</style>



