<template>


  <el-table :data="datalist" border stripe style="width: 100%" v-loading="listLoading" highlight-current-row
    max-height="600" size="small">
    <el-table-column prop="by1" label="课程名称" align="center"></el-table-column>
    <el-table-column prop="by2" label="课程图片" align="center">
      <template #default="scope">
        <img :src="'http://localhost:8088/OnlineLearning/' + scope.row.by2" alt="课程图片" style="width: 50px; height: 50px;">
      </template>
    </el-table-column>
    <el-table-column prop="ctime" label="收藏时间" align="center"></el-table-column>
    <el-table-column label="操作" min-width="200" align="center">
      <template #default="scope">
        <el-button type="primary" size="mini" @click="handleShow(scope.$index, scope.row)" icon="el-icon-view"
          style=" padding: 3px 6px 3px 6px;">查看</el-button>
        <el-button type="danger" size="mini" @click="handleDelete(scope.$index, scope.row)" icon="el-icon-delete"
          style=" padding: 3px 6px 3px 6px;">删除</el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-pagination @current-change="handleCurrentChange" :current-page="page.currentPage" :page-size="page.pageSize"
    background layout="total, prev, pager, next, jumper" :total="page.totalCount"
    style="float: right; margin: 10px 20px 0 0"></el-pagination>


</template>
<script>
import request, { base } from "../../../utils/http";
export default {
  name: 'favorites',
  components: {

  },
  data() {
    return {

      page: {
        currentPage: 1, // 当前页
        pageSize: 10, // 每页显示条目个数
        totalCount: 0, // 总条目数
      },
      isClear: false,

      listLoading: false, //列表加载状态
      btnLoading: false, //保存按钮加载状态
      datalist: [], //表格数据  

    };
  },
  created() {
    this.getDatas();
  },


  methods: {


    // 删除收藏
    handleDelete(index, row) {
      this.$confirm("确认删除该记录吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.listLoading = true;
          let url = base + "/favorites/del?id=" + row.id;
          request.post(url).then((res) => {
            this.listLoading = false;

            this.$message({
              message: "删除成功",
              type: "success",
              offset: 320,
            });
            this.getDatas();
          });
        })
        .catch(() => { });
    },

    // 分页
    handleCurrentChange(val) {
      this.page.currentPage = val;
      this.getDatas();
    },

    //获取列表数据
    getDatas() {
      let para = {
        sno: sessionStorage.getItem("lname"),

      };
      this.listLoading = true;
      let url = base + "/favorites/list?currentPage=" + this.page.currentPage + "&pageSize=" + this.page.pageSize;
      request.post(url, para).then((res) => {
        if (res.resdata.length > 0) {
          this.isPage = true;
        } else {
          this.isPage = false;
        }
        this.page.totalCount = res.count;
        this.datalist = res.resdata;
        this.listLoading = false;
      });
    },


    // 查看
    handleShow(index, row) {
      this.$router.push({
        path: "/courseView",
        query: {
          id: row.cid,
        },
      });
    },

    // 编辑
    handleEdit(index, row) {
      this.$router.push({
        path: "/Favorites_Edit",
        query: {
          id: row.id,
        },
      });
    },
  },
}

</script>

<style></style>
