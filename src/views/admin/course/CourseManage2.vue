<template>
  <div style="width: 100%;line-height: 30px;text-align: left;">
    <el-col :span="24" style="padding-bottom: 0px; margin-left: 10px">
      <el-form :inline="true" :model="filters">
        <el-form-item>
          <el-input v-model="filters.cname" placeholder="课程名称" size="small"></el-input>
        </el-form-item>
        <el-form-item label="课程分类" prop="catid">
          <el-select v-model="filters.catid" placeholder="请选择" size="small">
            <el-option label="全部" value=""></el-option>
            <el-option v-for="item in coursecategoriesList" :key="item.catid" :label="item.catname"
              :value="item.catid"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="授课教师" prop="tno">
          <el-select v-model="filters.tno" placeholder="请选择" size="small">
            <el-option label="全部" value=""></el-option>
            <el-option v-for="item in teachersList" :key="item.tno" :label="item.tname" :value="item.tno"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="small" @click="query" icon="el-icon-search">搜索</el-button>
        </el-form-item>
      </el-form>
    </el-col>

    <el-table :data="datalist" border stripe style="width: 100%" v-loading="listLoading" highlight-current-row
      max-height="600" size="small">
      <el-table-column prop="cname" label="课程名称" align="center"></el-table-column>
      <el-table-column prop="catname" label="课程分类" align="center"></el-table-column>
      <el-table-column prop="cimage" label="课程图片" width="70" align="center">
        <template #default="scope">
          <img :src="'http://localhost:8088/OnlineLearning/' + scope.row.cimage" style="width: 50px;height: 50px" />
        </template>
      </el-table-column>
      <el-table-column prop="thours" label="总课时" align="center"></el-table-column>
      <el-table-column prop="tname" label="授课教师" align="center"></el-table-column>
      <el-table-column prop="ctotal" label="浏览量" align="center"></el-table-column>
      <el-table-column prop="addtime" label="创建时间" align="center"></el-table-column>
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
  name: 'course',
  components: {

  },
  data() {
    return {
      filters: {
        //列表查询参数
        cname: '',
        catid: '',
        tno: '',
      },

      page: {
        currentPage: 1, // 当前页
        pageSize: 10, // 每页显示条目个数
        totalCount: 0, // 总条目数
      },
      isClear: false,
      coursecategoriesList: [], //课程分类
      teachersList: [], //授课教师

      listLoading: false, //列表加载状态
      btnLoading: false, //保存按钮加载状态
      datalist: [], //表格数据  

    };
  },
  created() {
    this.getDatas();
    this.getcoursecategoriesList();
    this.getteachersList();
  },


  methods: {


    // 删除课程
    handleDelete(index, row) {
      this.$confirm("确认删除该记录吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.listLoading = true;
          let url = base + "/course/del?id=" + row.cid;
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
        cname: this.filters.cname,
        catid: this.filters.catid,
        tno: this.filters.tno,

      };
      this.listLoading = true;
      let url = base + "/course/list?currentPage=" + this.page.currentPage + "&pageSize=" + this.page.pageSize;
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

    getcoursecategoriesList() {
      let para = {};
      this.listLoading = true;
      let url = base + "/coursecategories/list?currentPage=1&pageSize=1000";
      request.post(url, para).then((res) => {
        this.coursecategoriesList = res.resdata;
      });
    },

    getteachersList() {
      let para = {};
      this.listLoading = true;
      let url = base + "/teachers/list?currentPage=1&pageSize=1000";
      request.post(url, para).then((res) => {
        this.teachersList = res.resdata;
      });
    },

    // 查看
    handleShow(index, row) {
      this.$router.push({
        path: "/CourseDetail",
        query: {
          id: row.cid,
        },
      });
    },

    // 编辑
    handleEdit(index, row) {
      this.$router.push({
        path: "/CourseEdit",
        query: {
          id: row.cid,
        },
      });
    },
  },
}

</script>
<style scoped></style>
