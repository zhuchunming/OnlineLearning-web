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
          <span v-if="scope.row.content != null">{{ scope.row.content.substring(0, 10) }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="sno" label="账号" align="center"></el-table-column>
      <el-table-column prop="addtime" label="留言时间" align="center"></el-table-column>
      <el-table-column prop="replyteacher" label="教师回复" align="center">
        <template #default="scope">
          <span v-if="scope.row.replyteacher != null">{{ scope.row.replyteacher.substring(0, 10) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" min-width="200" align="center">
        <template #default="scope">
          <el-button type="primary" size="mini" @click="handleShow(scope.$index, scope.row)" icon="el-icon-zoom-in"
            style="padding: 3px 6px 3px 6px;">详情</el-button>
          <el-button v-if="!scope.row.replyteacher" type="success" size="mini"
            @click="handleReply(scope.$index, scope.row)" icon="el-icon-chat-line-round"
            style="padding: 3px 6px 3px 6px;">回复</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.$index, scope.row)" icon="el-icon-delete"
            style="padding: 3px 6px 3px 6px;">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination @current-change="handleCurrentChange" :current-page="page.currentPage" :page-size="page.pageSize"
      background layout="total, prev, pager, next, jumper" :total="page.totalCount"
      style="float: right; margin: 10px 20px 0 0"></el-pagination>

    <!-- 添加回复弹窗 -->
    <el-dialog v-model="replyDialogVisible" title="回复留言" width="50%">
      <el-form :model="replyForm" label-width="80px">
        <el-form-item label="留言标题" prop="mtitle">
          <el-input v-model="replyForm.mtitle" disabled></el-input>
        </el-form-item>
        <el-form-item label="留言内容" prop="content">
          <el-input v-model="replyForm.content" type="textarea" :rows="3" disabled></el-input>
        </el-form-item>
        <el-form-item label="回复内容" prop="replyteacher">
          <el-input v-model="replyForm.replyteacher" type="textarea" :rows="4" placeholder="请输入回复内容"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="replyDialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="submitReply">确 定</el-button>
        </span>
      </template>
    </el-dialog>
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

      replyDialogVisible: false,
      replyForm: {
        id: '',
        mtitle: '',
        content: '',
        replyteacher: ''
      }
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
      var user = JSON.parse(sessionStorage.getItem('user'));
      let para = {
        cid: this.filters.cid,
        mtitle: this.filters.mtitle,
        sno: this.filters.sno,
        condition: " and  a.cid in(select cid from course where tno='" + user.tno + "')"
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
      var user = JSON.parse(sessionStorage.getItem('user'));
      let para = {
        tno: user.tno,
      };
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

    // 打开回复弹窗
    handleReply(index, row) {
      this.replyForm = {
        id: row.id,
        mtitle: row.mtitle,
        content: row.content,
        replyteacher: ''
      };
      this.replyDialogVisible = true;
    },

    // 提交回复
    async submitReply() {
      if (!this.replyForm.replyteacher) {
        this.$message.warning("请输入回复内容");
        return;
      }

      try {
        await request.post(base + "/coursemessage/update", {
          id: this.replyForm.id,
          replyteacher: this.replyForm.replyteacher
        });

        this.$message.success("回复成功");
        this.replyDialogVisible = false;
        this.query(); // 刷新列表
      } catch (error) {
        console.error("回复失败", error);
        this.$message.error("回复失败");
      }
    }
  },
}

</script>
<style scoped>
.el-dialog__body {
  padding: 20px;
}

.dialog-footer {
  text-align: right;
  padding-top: 20px;
}

/* 禁用状态的输入框样式 */
.el-input.is-disabled .el-input__inner,
.el-textarea.is-disabled .el-textarea__inner {
  background-color: #f5f7fa;
  border-color: #e4e7ed;
  color: #606266;
}
</style>
