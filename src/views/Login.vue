<template>
  <div class="login-page">
    <div class="container">
      <div class="login-container">
        <div class="login-box">
          <div class="text-center mb-4">
            <i class="bi bi-shield-lock text-primary" style="font-size: 3rem"></i>
            <h2 class="mt-3">在线学习平台</h2>
            <p class="text-muted">请输入您的账号和密码</p>
          </div>
          <form id="loginForm">
            <div class="form-floating mb-4">
              <input type="text" class="form-control" id="username" placeholder="用户名" v-model="loginModel.username" />
              <label for="username"><i class="bi bi-person me-2"></i>用户名</label>
            </div>
            <div class="form-floating mb-4">
              <input type="password" class="form-control" id="password" placeholder="密码"
                v-model="loginModel.password" />
              <label for="password"><i class="bi bi-key me-2"></i>密码</label>
            </div>
            <div class="mb-4">
              <div class="role-selection">
                <el-radio label="管理员" v-model="loginModel.radio">管理员</el-radio>
                <el-radio label="教师" v-model="loginModel.radio">教师</el-radio>

              </div>
            </div>

            <button type="button" class="btn btn-primary w-100 py-2 mb-3" @click="login">
              <i class="bi bi-box-arrow-in-right me-2"></i>登录
            </button>
            <a href="#" @click="toreg"> 教师注册 </a>

       

          </form>

        </div>
        <div class="text-center text-white mt-4">
          <small>&copy; 管理系统. All rights reserved.</small>
        </div>
      </div>
    </div>
  </div>

  <el-dialog title="教师注册" v-model="formVisible" width="40%" :close-on-click-modal="false">
    <el-form :model="formData" label-width="20%" ref="formDataRef" :rules="rules" align="left">
      <el-form-item label="教师编号" prop="tno">
        <el-input v-model="formData.tno" placeholder="教师编号" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input type="password" v-model="formData.password" placeholder="密码" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item label="确认密码" prop="password2">
        <el-input type="password" v-model="formData.password2" placeholder="确认密码" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item label="姓名" prop="tname">
        <el-input v-model="formData.tname" placeholder="姓名" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item label="性别" prop="gender">
        <el-radio-group v-model="formData.gender">
          <el-radio label="男">
            男
          </el-radio>
          <el-radio label="女">
            女
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="手机号码" prop="phone">
        <el-input v-model="formData.phone" placeholder="手机号码" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item label="电子邮箱" prop="email">
        <el-input v-model="formData.email" placeholder="电子邮箱" style="width:50%;"></el-input>
      </el-form-item>
      <el-form-item prop="avatar" label="头像" min-width="20%">
        <el-input v-model="formData.avatar" placeholder="头像" readonly="true" style="width:50%;"></el-input>
        <el-button type="primary" size="small" @click="showUpload">上传</el-button>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="reg" :loading="btnLoading">注 册</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>

      <el-dialog v-model="uploadVisible" title="附件上传" custom-class="el-dialog-widthSmall" @close="closeDialog">
        <div>
          <b>请选择文件（png,jpg格式）进行上传！&emsp;</b>
        </div>
        <el-upload action="http://localhost:8088/gouwu/api/common/uploadFile" style="
                  margin: auto;
                  margin-top: 10px;
                  border: 1px solid #dcdfe6;
                  border-radius: 4px;
                " drag :limit="1" :on-preview="handlePreview" :on-remove="handleRemove" :file-list="fileList"
          :on-exceed="handleExceed" :auto-upload="false" name="file" :on-change="fileListChange">
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">
            将数据文件拖到此处，或<em>点击上传</em>
          </div>
          <div class="el-upload__tip">
            <div style="display: inline; color: #d70000; font-size: 14px" class="uploadFileWarning" id="uploadFileWarning">
            </div>
          </div>
        </el-upload>
        <span class="dialog-footer">
          <el-button @click="hideUpload">取 消</el-button>
          <el-button type="primary" @click="handleConfirm">提 交</el-button>
        </span>
      </el-dialog>

</template>
<script>
import request, { base } from "../../utils/http";
export default {
  name: "Login",
  data() {
    return {
      year: new Date().getFullYear(),
      loginModel: {
        username: "",
        password: "",
        radio: "管理员",
      },
      loginModel2: {},
      add: true, //是否是添加
      formVisible: false,
      formData: {},

      addrules: {
        tno: [{ required: true, message: '请输入教师编号', trigger: 'blur' },],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
        password2: [{ required: true, message: '请输入密码', trigger: 'blur' }, { validator: (rule, value, callback) => { if (value !== this.formData.password) { callback(new Error('两次输入密码不一致!')); } else { callback(); } }, trigger: 'blur' },],
        tname: [{ required: true, message: '请输入姓名', trigger: 'blur' },],
        gender: [{ required: true, message: '请输入性别', trigger: 'blur' },],
        phone: [{ required: true, message: '请输入手机号码', trigger: 'blur' }, { pattern: /^1[3456789]\d{9}$/, message: '手机号码格式不正确', trigger: 'blur' },],
        email: [{ required: true, message: '请输入电子邮箱', trigger: 'blur' }, { pattern: /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(.[a-zA-Z0-9_-])+/, message: '电子邮箱格式不正确', trigger: 'blur' },],
        avatar: [{ required: true, message: '请上传头像', trigger: 'blur' }],
      },


      btnLoading: false, //按钮是否在加载中
      uploadVisible: false, //上传弹出框


    };
  },
  mounted() { },
  created() {

  },
  methods: {
    login() {
      let that = this;

      if (that.loginModel.username == "") {
        that.$message({
          message: "请输入账号",
          type: "warning",
        });
        return;
      }
      if (that.loginModel.password == "") {
        that.$message({
          message: "请输入密码",
          type: "warning",
        });
        return;
      }

      this.loading = true;
      var role = that.loginModel.radio; //获取身份
      if (role == '管理员') {
        let url = base + "/admin/login";
        this.loginModel2.aname = this.loginModel.username;
        this.loginModel2.loginpassword = this.loginModel.password;
        request.post(url, this.loginModel2).then((res) => {
          this.loading = false;
          if (res.code == 200) {
            console.log(JSON.stringify(res.resdata));
            sessionStorage.setItem("user", JSON.stringify(res.resdata));
            sessionStorage.setItem("userLname", res.resdata.aname);
            sessionStorage.setItem("role", "管理员");
            this.$router.push("/main");
          } else {
            this.$message({
              message: res.msg,
              type: "error",
            });
          }
        });
      }
      else if (role == '教师') {
        let url = base + "/teachers/login";
        this.loginModel2.tno = this.loginModel.username;
        this.loginModel2.password = this.loginModel.password;
        request.post(url, this.loginModel2).then((res) => {
          this.loading = false;
          if (res.code == 200) {
            console.log(JSON.stringify(res.resdata));
            sessionStorage.setItem("user", JSON.stringify(res.resdata));
            sessionStorage.setItem("userLname", res.resdata.tno);
            sessionStorage.setItem("role", "教师");
            this.$router.push("/main");
          } else {
            this.$message({
              message: res.msg,
              type: "error",
            });
          }
        });
      }


    },

    toreg() {
      this.formVisible = true;
      this.add = true;
      this.isClear = true;
      this.rules = this.addrules;
      this.$nextTick(() => {
        this.$refs["formDataRef"].resetFields();
      });
    },

    //注册
    reg() {
      //表单验证
      this.$refs["formDataRef"].validate((valid) => {

        if (valid) {
          let url = base + "/teachers/add"; //请求地址
          this.btnLoading = true; //按钮加载状态
          request.post(url, this.formData).then((res) => { //请求接口             
            if (res.code == 200) {
              this.$message({
                message: "恭喜您，注册成功，请登录！",
                type: "success",
                offset: 320,
              });
              this.formVisible = false; //关闭表单
              this.btnLoading = false; //按钮加载状态
              this.$refs["formDataRef"].resetFields(); //重置表单
              this.$refs["formDataRef"].clearValidate();
            }
            else if (res.code == 201) {
              this.$message({
                message: res.msg,
                type: "error",
                offset: 320,
              });
            }
            else {
              this.$message({
                message: "服务器错误",
                type: "error",
                offset: 320,
              });
            }
          });
        }
      });
    },
    //显示上传框
    showUpload() {
      this.uploadVisible = true;
    },

    //隐藏上传框
    hideUpload() {
      this.uploadVisible = false;
    },
    //上传
    handleRemove(file, fileList) {
      this.fileList = fileList;
    },
    handlePreview(file) {
      console.log(file);
    },
    handleExceed(files, fileList) {
      this.$message({
        duration: 1000,
        message: "只能上传一个文件",
        type: "error",
        offset: 320,
      });
    },
    // 判断上传文件后缀
    fileListChange(file, fileList) {
      let extendFileName = "png,jpg";
      let extendFileNames = extendFileName.split(",");
      let regExpRules = [];
      for (let i = 0; i < extendFileNames.length; i++) {
        regExpRules.push(
          new RegExp("(.*).(" + extendFileNames[i] + ")$", "gim")
        );
      }
      let fileNames = [];
      let files = [];
      let that = this;
      fileList.forEach(function (key, val) {
        let ret = false;
        for (let i = 0; i < regExpRules.length; i++) {
          ret = ret || regExpRules[i].test(key["name"]);
        }
        if (!ret) {
          console.log(key["name"] + ":" + ret);
          that.$message({
            duration: 1000,
            message: "上传的文件后缀必须为" + extendFileName + "格式！",
            type: "error",
            offset: 320,
          });
          return false;
        }
        if (fileNames.indexOf(key["name"]) != -1) {
          that.$message({
            duration: 1000,
            message: "上传的文件重复！",
            type: "error",
            offset: 320,
          });
          return false;
        }
        //只能上传一个文件，用最后上传的覆盖
        if (!that.multiFiles) {
          files = [];
          fileNames = [];
        }
        files.push(key);
        fileNames.push(key["name"]);
        if (fileNames !== "") {
          // $('#uploadMad .el-upload-dragger').css('border-color', '#409eff');
        }
        //$(".uploadFileWarning").text("");
      });
      this.files = fileNames;
      this.fileList = files;
    },
    /**
     * 确认按钮
     */
    handleConfirm() {
      let filePath = this.fileList;
      if (filePath.length === 0) {
        this.$message({
          duration: 1000,
          message: "请选择文件！",
          type: "error",
          offset: 320,
        });
        return false;
      }
      let formData = new FormData();
      this.fileList.forEach((file) => {
        formData.append("file", file.raw, file.raw.name);
      });
      let url = base + "/common/uploadFile";
      console.log("url=" + url);
      request.post(url, formData).then((res) => {
        console.log(res);
        let furl = res.resdata.filePath;
        this.formData.avatar = furl;  // 上传文件的路径
        this.hideUpload();
        console.log(res);
      });
    },







  },
};
</script>

<style lang="scss" scoped>
@import url(../assets/css/ht_bootstrap.min.css);
@import url(../assets/css/ht_bootstrap-icons.css);
@import url(../assets/css/ht_style.css);

.role-selection {
  display: flex;
  justify-content: center;
  gap: 30px;
  padding: 10px 0;
}

.role-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.role-option input[type='radio'] {
  width: 18px;
  height: 18px;
  margin: 0;
  cursor: pointer;
}

.role-option label {
  margin: 0;
  cursor: pointer;
  font-size: 1rem;
  color: #6e707e;
}

.role-option:hover label {
  color: var(--primary-color);
}
</style>
