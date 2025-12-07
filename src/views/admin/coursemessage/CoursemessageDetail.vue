<template>
    <div style="width: 100%;line-height: 30px;text-align: left;">
       <el-form :model="formData" label-width="20%" align="left">
<el-form-item label="课程留言id">
{{formData.id}}</el-form-item>
<el-form-item label="课程">
{{formData.cname}}</el-form-item>
<el-form-item label="留言标题">
{{formData.mtitle}}</el-form-item>
<el-form-item label="留言内容">
{{formData.content}}</el-form-item>
<el-form-item label="账号">
{{formData.sno}}</el-form-item>
<el-form-item label="留言时间">
{{formData.addtime}}</el-form-item>
<el-form-item label="教师回复">
{{formData.replyteacher}}</el-form-item>
<el-form-item>
<el-button type="info" size="small" @click="back" icon="el-icon-back">返 回</el-button>
</el-form-item>
</el-form>


    </div>
</template>

<script>
        
        import request, { base } from "../../../../utils/http";
        export default {
            name: 'CoursemessageDetail',
            components: {
            },
            data() {
                return {
                    id: '',
                    formData: {}, //表单数据         
        
                };
            },
            created() {
                this.id = this.$route.query.id; //获取参数
                this.getDatas();
            },
        
        
            methods: {
        
                //获取列表数据
                getDatas() {
                    let para = {
                    };
                    this.listLoading = true;
                    let url = base + "/coursemessage/get?id=" + this.id;
                    request.post(url, para).then((res) => {
                        this.formData = JSON.parse(JSON.stringify(res.resdata));
                        this.listLoading = false;
                    });
                },
        
                // 返回
                back() {
                    //返回上一页
                    this.$router.go(-1);
                },
        
            },
        }

</script>
<style scoped>
</style>
 

