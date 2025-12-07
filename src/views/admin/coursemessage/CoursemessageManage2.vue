<template>
  <div style="width: 100%;line-height: 30px;text-align: left;">
    <el-col :span="24" style="padding-bottom: 0px; margin-left: 10px">
      <el-form :inline="true" :model="filters">
        <el-form-item label="课程" prop="cid">
          <el-select v-model="filters.cid" placeholder="请选择" size="small">
            <el-option label="全部" value=""></el-option>
            <el-option v-for="item in courseList" :key="item.cid" :label="item.cname" :value="item.cid"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-input v-model="filters.mtitle" placeholder="留言标题" size="small"></el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="filters.sno" placeholder="账号" size="small"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="small" @click="query" icon="el-icon-search">搜索</el-button>
        </el-form-item>
      </el-form>
    </el-col>

    <el-table :data="datalist" border stripe style="width: 100%" v-loading="listLoading" highlight-current-row
      max-height="600" size="small">
      <el-table-column prop="cname" label="课程" align="center"></el-table-column>
      <el-table-column prop="mtitle" label="留言标题" align="center"></el-table-column>
      <el-table-column prop="content" label="留言内容" align="center">
        <template #default="scope">
          <span v-if="scope.row.content != null">{{ scope.row.content.substring(0, 20) }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="sno" label="账号" align="center"></el-table-column>
      <el-table-column prop="addtime" label="留言时间" align="center"></el-table-column>
      <el-table-column prop="replyteacher" label="教师回复" align="center">
        <template #default="scope">
          <span v-if="scope.row.replyteacher != null">{{ scope.row.replyteacher.substring(0, 20) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" min-width="200" align="center">
        <template #default="scope">
          <el-button type="primary" size="mini" @click="handleShow(scope.$index, scope.row)" icon="el-icon-zoom-in"
            style=" padding: 3px 6px 3px 6px;">详情</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.$index, scope.row)" icon="el-icon-delete"
            style=" padding: 3px 6px 3px 6px;">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination @current-change="handleCurrentChange" :current-page="page.currentPage" :page-size="page.pageSize"
      background layout="total, prev, pager, next, jumper" :total="page.totalCount"
      style="float: right; margin: 10px 20px 0 0"></el-pagination>

  </div>
</template>

<script>
import request, { base } from "../../../../utils/http";
export default {
  name: 'coursemessage',
  components: {

  },
  data() {
    return {
      filters: {
        //列表查询参数
        cid: '',
        mtitle: '',
        sno: '',
      },

      page: {
        currentPage: 1, // 当前页
        pageSize: 10, // 每页显示条目个数
        totalCount: 0, // 总条目数
      },
      isClear: false,
      courseList: [], //课程

      listLoading: false, //列表加载状态
      btnLoading: false, //保存按钮加载状态
      datalist: [], //表格数据  

    };
  },
  created() {
    this.getDatas();
    this.getcourseList();
  },


  methods: {


    // 删除互动讨论
    handleDelete(index, row) {
      this.$confirm("确认删除该记录吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.listLoading = true;
          let url = base + "/coursemessage/del?id=" + row.id;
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
        cid: this.filters.cid,
        mtitle: this.filters.mtitle,
        sno: this.filters.sno,

      };
      this.listLoading = true;
      let url = base + "/coursemessage/list?currentPage=" + this.page.currentPage + "&pageSize=" + this.page.pageSize;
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
    //查询
    query() {
      this.getDatas();
    },

    getcourseList() {
      let para = {};
      this.listLoading = true;
      let url = base + "/course/list?currentPage=1&pageSize=1000";
      request.post(url, para).then((res) => {
        this.courseList = res.resdata;
      });
    },

    // 查看
    handleShow(index, row) {
      this.$router.push({
        path: "/CoursemessageDetail",
        query: {
          id: row.id,
        },
      });
    },

    // 编辑
    handleEdit(index, row) {
      this.$router.push({
        path: "/CoursemessageEdit",
        query: {
          id: row.id,
        },
      });
    },
  },
}

</script>
<style scoped></style>
