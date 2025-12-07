<template>
  <div style="width: 100%;line-height: 30px;text-align: left;">
    <el-form :model="formData" label-width="20%" ref="formDataRef" :rules="addrules" align="left">
      <el-form-item label="所属课程" prop="cid">
        <el-select v-model="formData.cid" placeholder="请选择" size="small">
          <el-option v-for="item in courseList" :key="item.cid" :label="item.cname" :value="item.cid"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="试题内容" prop="content">
        <WangEditor ref="wangEditorRef" v-model="formData.content" :config="editorConfig" :isClear="isClear"
          @change="editorChange"></WangEditor>
      </el-form-item>
      <el-form-item label="试题答案" prop="answer">
        <el-input v-model="formData.answer" placeholder="试题答案" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item label="试题解析" prop="analysis">
        <el-input type="textarea" :rows="5" v-model="formData.analysis" placeholder="试题解析" size="small"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" @click="save" :loading="btnLoading" icon="el-icon-upload">提 交</el-button>
        <el-button type="info" size="small" @click="goBack" icon="el-icon-back">返 回</el-button>
      </el-form-item>
    </el-form>


  </div>
</template>

<script>
import request, { base } from "../../../../utils/http";
import WangEditor from "../../../components/WangEditor";
export default {
  name: 'QuestionsEdit',
  components: {
    WangEditor,
  },
  data() {
    return {
      id: '',
      isClear: false,
      uploadVisible: false,
      btnLoading: false, //保存按钮加载状态     
      formData: {}, //表单数据           
      addrules: {
        cid: [{ required: true, message: '请选择所属课程', trigger: 'onchange' }],
        answer: [{ required: true, message: '请输入试题答案', trigger: 'blur' },
        ], analysis: [{ required: true, message: '请输入试题解析', trigger: 'blur' },
        ],
      },

    };
  },
  created() {
    this.id = this.$route.query.id;
    this.getDatas();
    this.getcourseList();
  },


  methods: {

    //获取列表数据
    getDatas() {
      let para = {
      };
      this.listLoading = true;
      let url = base + "/questions/get?id=" + this.id;
      request.post(url, para).then((res) => {
        this.formData = JSON.parse(JSON.stringify(res.resdata));
        this.listLoading = false;
        this.$refs["wangEditorRef"].editor.txt.html(this.formData.content);
        this.cid = this.formData.cid;
        this.formData.cid = this.formData.cname;

      });
    },

    // 添加
    save() {
      this.$refs["formDataRef"].validate((valid) => { //验证表单
        if (valid) {
          let url = base + "/questions/update";
          this.btnLoading = true;
          this.formData.cid = this.formData.cid == this.formData.cname ? this.cid : this.formData.cid;

          request.post(url, this.formData).then((res) => { //发送请求         
            if (res.code == 200) {
              this.$message({
                message: "操作成功",
                type: "success",
                offset: 320,
              });
              this.$router.push({
                path: "/QuestionsManage",
              });
            } else {
              this.$message({
                message: res.msg,
                type: "error",
                offset: 320,
              });
            }
            this.btnLoading = false;
          });
        }

      });
    },

    // 返回
    goBack() {
      this.$router.push({
        path: "/QuestionsManage",
      });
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


    // 富文本编辑器
    editorChange(val) {
      this.formData.content = val;
    },

  },
}

</script>
<style scoped></style>
