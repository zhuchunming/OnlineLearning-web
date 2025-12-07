<template>
    <div style="width: 100%;line-height: 30px;text-align: left;">
        <el-form :model="formData" label-width="20%" align="left">
            <el-form-item label="视频id">
                {{ formData.vid }}</el-form-item>
            <el-form-item label="视频名称">
                {{ formData.vname }}</el-form-item>
            <el-form-item label="所属课程">
                {{ formData.cname }}</el-form-item>
            <el-form-item label="视频文件" prop="vfile">
                <video :src="'http://localhost:8088/OnlineLearning/' + formData.vfile" style="width: 550px;height:auto"
                    controls />
            </el-form-item>
            <el-form-item label="视频介绍" prop="vdescription">
                <div v-html="formData.vdescription"></div>
            </el-form-item>
            <el-form-item label="上传时间">
                {{ formData.uploadtime }}</el-form-item>
            <el-form-item>
                <el-button type="info" size="small" @click="back" icon="el-icon-back">返 回</el-button>
            </el-form-item>
        </el-form>


    </div>
</template>

<script>

import request, { base } from "../../../../utils/http";
export default {
    name: 'TeachingvideosDetail',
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
            let url = base + "/teachingvideos/get?id=" + this.id;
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
<style scoped></style>
