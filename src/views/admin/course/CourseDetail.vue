<template>
    <div style="width: 100%;line-height: 30px;text-align: left;">
       <el-form :model="formData" label-width="20%" align="left">
<el-form-item label="课程id">
{{formData.cid}}</el-form-item>
<el-form-item label="课程名称">
{{formData.cname}}</el-form-item>
<el-form-item label="课程分类">
{{formData.catname}}</el-form-item>
<el-form-item label="课程图片" prop="cimage">
<img :src="'http://localhost:8088/OnlineLearning/' +formData.cimage" style="width: 150px;height: 150px" />
</el-form-item>
<el-form-item label="总课时">
{{formData.thours}}</el-form-item>
<el-form-item label="课程介绍" prop="cdesc">
<div v-html="formData.cdesc"></div>
</el-form-item>
<el-form-item label="授课教师">
{{formData.tname}}</el-form-item>
<el-form-item label="浏览量">
{{formData.ctotal}}</el-form-item>
<el-form-item label="创建时间">
{{formData.addtime}}</el-form-item>
<el-form-item>
<el-button type="info" size="small" @click="back" icon="el-icon-back">返 回</el-button>
</el-form-item>
</el-form>


    </div>
</template>

<script>
        
        import request, { base } from "../../../../utils/http";
        export default {
            name: 'CourseDetail',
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
                    let url = base + "/course/get?id=" + this.id;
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
 

