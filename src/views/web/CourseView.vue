<template>
    <div>
        <table style="width:100%; line-height:29px;font-size:12px;">
            <tr>
                <td width="330">
                    <img :src="'http://localhost:8088/OnlineLearning/' + colist.cimage" style='width:300px' />
                </td>
                <td align="left">
                    <table width="100%">
                        <tr>
                            <td style="font-size:16px;font:bold;">{{ colist.cname }}</td>
                        </tr>
                        <tr>
                            <td>总课时：{{ colist.thours }}</td>
                        </tr>
                        <tr>
                            <td>授课教师：{{ colist.tname }}</td>
                        </tr>
                        <tr>
                            <td>浏览量： <b style="color:red;">{{ colist.ctotal }}</b></td>
                        </tr>
                        <tr>
                            <td>
                                <el-button type="primary" size="small" @click="handleFavorite"
                                    :icon="isFavorite ? 'el-icon-star-on' : 'el-icon-star-off'">
                                    {{ isFavorite ? '已收藏' : '加入收藏' }}
                                </el-button>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>

        <!-- 视频详情弹窗 -->
        <el-dialog v-model="videoDialogVisible" title="视频详情" width="800px" :before-close="handleClose"
            custom-class="video-dialog">
            <el-form label-width="20%" v-if="currentVideo" class="video-form">
                <el-form-item label="视频名称" class="video-title">
                    <span>{{ currentVideo.vname }}</span>
                </el-form-item>
                <el-form-item label="所属课程" class="course-name">
                    <span>{{ colist.cname }}</span>
                </el-form-item>
                <el-form-item label="视频文件" class="video-player">
                    <div class="video-container">
                        <video :src="'http://localhost:8088/OnlineLearning/' + currentVideo.vfile"
                            style="width: 100%; height: auto; max-height: 400px;" controls controlsList="nodownload"
                            class="main-video" />
                    </div>
                </el-form-item>
                <el-form-item label="视频介绍" class="video-desc">
                    <div class="desc-content" v-html="currentVideo.vdescription"></div>
                </el-form-item>
                <el-form-item label="上传时间" class="upload-time">
                    <span>{{ currentVideo.uploadtime }}</span>
                </el-form-item>
            </el-form>
        </el-dialog>

        <!-- 课件详情弹窗 -->
        <el-dialog v-model="materialDialogVisible" title="课件详情" width="800px" :before-close="handleMaterialClose"
            custom-class="material-dialog">
            <el-form label-width="20%" v-if="currentMaterial" class="material-form">
                <el-form-item label="课件名称" class="material-title">
                    <span>{{ currentMaterial.cmname }}</span>
                </el-form-item>
                <el-form-item label="所属课程" class="course-name">
                    <span>{{ colist.cname }}</span>
                </el-form-item>
                <el-form-item label="课件文件" class="material-file">
                    <a :href="'http://localhost:8088/OnlineLearning/' + currentMaterial.filepath" target="_blank">下载</a>
                </el-form-item>
                <el-form-item label="课件介绍" class="material-desc">
                    <div class="desc-content" v-html="currentMaterial.description"></div>
                </el-form-item>
                <el-form-item label="上传时间" class="upload-time">
                    <span>{{ currentMaterial.uploadtime }}</span>
                </el-form-item>
            </el-form>
        </el-dialog>

        <!-- 使用tabs组件 -->
        <el-tabs v-model="activeName">
            <!-- 课程介绍 -->
            <el-tab-pane label="课程介绍" name="intro">
                <div v-html="colist.cdesc"></div>
            </el-tab-pane>

            <!-- 教学视频 -->
            <el-tab-pane label="教学视频" name="videos">
                <el-table :data="videoList" border stripe style="width: 100%">
                    <el-table-column prop="vname" label="视频名称" align="center"></el-table-column>
                    <el-table-column prop="uploadtime" label="上传时间" align="center"></el-table-column>
                    <el-table-column label="操作" width="180" align="center">
                        <template #default="scope">
                            <el-button type="primary" size="mini" @click="showVideoDetail(scope.row)"
                                icon="el-icon-video-play">观看视频</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-tab-pane>

            <!-- 教学课件 -->
            <el-tab-pane label="教学课件" name="materials">
                <el-table :data="materialList" border stripe style="width: 100%">
                    <el-table-column prop="cmname" label="课件名称" align="center"></el-table-column>
                    <el-table-column prop="uploadtime" label="上传时间" align="center"></el-table-column>
                    <el-table-column label="操作" width="180" align="center">
                        <template #default="scope">
                            <el-button type="primary" size="mini" @click="showMaterialDetail(scope.row)"
                                icon="el-icon-document">查看详情</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-tab-pane>

            <!-- 在线测试 -->
            <el-tab-pane label="在线测试" name="test">
                <div v-if="!testStarted" class="test-intro">
                    <h3>在线测试说明</h3>
                    <div class="test-rules">
                        <p><i class="el-icon-info"></i> 本测试将从题库中随机抽取10道试题</p>
                        <p><i class="el-icon-info"></i> 题型包含选择题和判断题</p>
                        <p><i class="el-icon-info"></i> 每道题10分，满分100分</p>
                        <p><i class="el-icon-info"></i> 完成后可查看正确答案和解析</p>
                    </div>
                    <el-button type="primary" @click="startTest" size="large">开始测试</el-button>
                </div>

                <div v-else-if="!testSubmitted" class="test-content">
                    <div class="test-header">
                        <span class="question-count">共{{ questionList.length }}题，已答{{ answeredCount }}题</span>
                        <el-progress :percentage="(answeredCount / questionList.length) * 100" :format="format"
                            status="success">
                        </el-progress>
                    </div>

                    <div v-for="(question, index) in questionList" :key="index" class="question-item">
                        <div class="question-header">
                            <span class="question-number">第{{ index + 1 }}题</span>
                            <span class="question-type">{{ isJudgement(question.answer) ? '判断题' : '选择题' }}</span>
                        </div>

                        <div class="question-content" v-html="question.content"></div>

                        <div class="answer-section">
                            <template v-if="isJudgement(question.answer)">
                                <el-radio-group v-model="answers[index]">
                                    <el-radio label="正确">正确</el-radio>
                                    <el-radio label="错误">错误</el-radio>
                                </el-radio-group>
                            </template>
                            <template v-else>
                                <div class="choice-question">
                                    <el-radio-group v-model="answers[index]">
                                        <el-radio v-for="option in question.options" :key="option.label"
                                            :label="option.label">
                                            {{ option.label }}. {{ option.content }}
                                        </el-radio>
                                    </el-radio-group>
                                </div>
                            </template>
                        </div>
                    </div>

                    <div class="test-footer">
                        <el-button type="primary" @click="submitTest" :disabled="!isAllAnswered">
                            提交答案
                        </el-button>
                    </div>
                </div>

                <div v-else class="test-result">
                    <div class="score-section">
                        <div class="score-circle">
                            <span class="score-number">{{ testScore }}</span>
                            <span class="score-label">分</span>
                        </div>
                        <div class="score-text">
                            {{ getScoreComment() }}
                        </div>
                    </div>

                    <div class="result-analysis">
                        <div v-for="(question, index) in questionList" :key="index" class="analysis-item">
                            <div class="question-header">
                                <span class="question-number">第{{ index + 1 }}题</span>
                                <span :class="['result-tag', answers[index] === question.answer ? 'correct' : 'wrong']">
                                    {{ answers[index] === question.answer ? '正确' : '错误' }}
                                </span>
                            </div>

                            <div class="question-content" v-html="question.content"></div>

                            <div class="answer-analysis">
                                <p>你的答案：<span
                                        :class="answers[index] === question.answer ? 'correct-text' : 'wrong-text'">
                                        {{ answers[index] }}
                                    </span></p>
                                <p>正确答案：<span class="correct-text">{{ question.answer }}</span></p>
                                <div class="analysis-content">
                                    <h4>解析：</h4>
                                    <p>{{ question.analysis }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="test-footer">
                        <el-button type="primary" @click="retakeTest">重新测试</el-button>
                    </div>
                </div>
            </el-tab-pane>

            <!-- 互动讨论 -->
            <el-tab-pane label="互动讨论" name="discuss">
                <div v-if="!isLogin" class="login-tip">
                    请先<el-button type="text" @click="goLogin">登录</el-button>后参与讨论
                </div>
                <template v-else>
                    <div class="message-list">
                        <div v-for="msg in messageList" :key="msg.id" class="message-item">
                            <div class="message-header">
                                <div class="user-info">
                                    <img :src="'http://localhost:8088/OnlineLearning/' + msg.by1" class="user-avatar" />
                                    <span class="username">{{ msg.sno }}</span>
                                </div>
                                <span class="post-time">{{ msg.addtime }}</span>
                            </div>
                            <div class="message-content">
                                <h3 class="message-title">{{ msg.mtitle }}</h3>
                                <p class="message-text">{{ msg.content }}</p>
                            </div>
                            <div v-if="msg.replyteacher" class="teacher-reply">
                                <div class="reply-header">
                                    <i class="el-icon-s-custom"></i>
                                    <span>教师回复</span>
                                </div>
                                <p class="reply-content">{{ msg.replyteacher }}</p>
                            </div>
                        </div>
                    </div>
                    <div class="message-form">
                        <el-input v-model="newMessage.mtitle" placeholder="请输入标题"></el-input>
                        <el-input type="textarea" v-model="newMessage.content" placeholder="请输入内容" :rows="4">
                        </el-input>
                        <el-button type="primary" @click="submitMessage" style="width: 20%;">发表留言</el-button>
                    </div>
                </template>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import request, { base } from "../../../utils/http";

export default {
    name: "CourseView",
    data() {
        return {
            colist: "",
            activeName: "intro",
            courseId: null,
            videoList: [],
            materialList: [],
            questionList: [],
            messageList: [],
            testStarted: false,
            testSubmitted: false,
            testScore: 0,
            answeredCount: 0,
            answers: [],
            newMessage: {
                mtitle: "",
                content: "",
                cid: null
            },
            videoDialogVisible: false,
            currentVideo: null,
            materialDialogVisible: false,
            currentMaterial: null,
            isLogin: false,
            isFavorite: false,
            userSno: null
        };
    },
    created() {
        this.courseId = this.$route.query.id;
        this.getDatas();
        this.checkLoginStatus();
        this.getCourse();
    },
    watch: {
        activeName(tab) {
            // 切换标签时加载对应数据

            if (tab === 'videos') {
                this.getVideos();
            } else if (tab === 'materials') {
                this.getMaterials();
            } else if (tab === 'test') {
                this.getQuestions();
            } else if (tab === 'discuss') {
                this.getMessages();
            }
        }
    },
    computed: {
        isAllAnswered() {
            return this.answers.filter(answer => answer).length === this.questionList.length;
        }
    },
    methods: {
        //获取课程详情数据
        getDatas() {
            let para = {};
            this.listLoading = true;
            let url = base + "/course/get?id=" + this.courseId;
            request.post(url, para).then((res) => {
                this.colist = res.resdata;
                // 加载第一个标签页数据
                this.getVideos();
                this.getMaterials();
                this.getMessages();
            });
        },

        // 获取视频列表
        getVideos() {
            let para = { cid: this.courseId };
            request.post(base + "/teachingvideos/listByCourse", para).then((res) => {
                this.videoList = res.resdata;
            });
        },

        // 获取课件列表  
        getMaterials() {
            let para = { cid: this.courseId };
            request.post(base + "/teachingmaterials/listByCourse", para).then((res) => {
                this.materialList = res.resdata;
            });
        },

        // 添加随机抽取题目的方法
        getRandomQuestions(questions, count) {
            // 如果题目数量不足，返回所有题目
            if (questions.length <= count) {
                return questions;
            }

            // 随机抽取指定数量的题目
            const result = [];
            const copyQuestions = [...questions];

            for (let i = 0; i < count; i++) {
                const randomIndex = Math.floor(Math.random() * copyQuestions.length);
                result.push(copyQuestions[randomIndex]);
                copyQuestions.splice(randomIndex, 1);
            }

            return result;
        },

        // 修改获取题目的方法
        async getQuestions() {
            try {
                let para = { cid: this.courseId };
                const res = await request.post(base + "/questions/listByCourse", para);
                // 随机抽取10道题
                const allQuestions = res.resdata;


                if (allQuestions.length == 0) {
                    this.$message.warning("该课程没有题目");

                    return;
                }

                const randomQuestions = this.getRandomQuestions(allQuestions, 10);
                this.questionList = this.processQuestionData(randomQuestions);
                this.answers = new Array(this.questionList.length).fill(""); // 初始化答案数组
                this.answeredCount = 0; // 重置已答题数
            } catch (error) {
                console.error("获取题目失败", error);
                this.$message.error("获取题目失败");
            }
        },

        // 获取讨论列表
        getMessages() {
            let para = { cid: this.courseId };
            request.post(base + "/coursemessage/listByCourse", para).then((res) => {
                this.messageList = res.resdata;
            });
        },

        // 显示视频详情
        showVideoDetail(video) {
            this.currentVideo = video;
            this.videoDialogVisible = true;
        },

        // 关闭弹窗
        handleClose() {
            this.videoDialogVisible = false;
            this.currentVideo = null;
        },

        // 显示课件详情
        showMaterialDetail(material) {
            this.currentMaterial = material;
            this.materialDialogVisible = true;
        },

        // 关闭课件弹窗
        handleMaterialClose() {
            this.materialDialogVisible = false;
            this.currentMaterial = null;
        },

        // 下载课件文件
        downloadFile(material) {
            window.open(base + "/" + material.filepath);
        },

        // 修改原有的downloadMaterial方法
        downloadMaterial(material) {
            this.showMaterialDetail(material);
        },

        // 判是否为判断题
        isJudgement(answer) {
            return answer === "正确" || answer === "错误";
        },

        // 开始测试
        startTest() {
            if (!this.isLogin) {
                this.$message.warning("请先登录");
                return;
            }
            this.testStarted = true;
            this.testSubmitted = false;
            this.getQuestions(); // 获取随机题目
        },

        // 重新测试
        retakeTest() {
            this.startTest();
        },

        // 格式化进度条
        format(percentage) {
            return `${this.answeredCount}/${this.questionList.length}`;
        },

        // 获取分数评语
        getScoreComment() {
            if (this.testScore >= 90) return "太棒了！继续保持！";
            if (this.testScore >= 80) return "不错的成绩，还可以��好！";
            if (this.testScore >= 60) return "及格了，但还需要努力！";
            return "继续加油，相信你可以做得更好！";
        },

        // 提交测试
        async submitTest() {
            if (!this.isAllAnswered) {
                this.$message.warning("请答完所有题目");
                return;
            }

            // 计算得分
            let correctCount = 0;
            this.questionList.forEach((q, index) => {
                if (this.answers[index] === q.answer) {
                    correctCount++;
                }
            });

            this.testScore = correctCount * 10;
            this.testSubmitted = true;

            // 保存测试记录
            await this.submitTestRecord();
        },

        // 监听答案变化
        watchAnswers() {
            this.answeredCount = this.answers.filter(answer => answer).length;
        },

        // 提交留言
        submitMessage() {
            if (!this.isLogin) {
                this.$message.warning("请先登录");
                return;
            }

            if (!this.newMessage.mtitle || !this.newMessage.content) {
                this.$message.error("请输入标题和内容");
                return;
            }

            let para = {
                ...this.newMessage,
                cid: this.courseId,
                sno: sessionStorage.getItem("lname"),
                addtime: new Date().toLocaleString()
            };

            request.post(base + "/coursemessage/add", para).then(() => {
                this.$message.success("留言成功");
                this.getMessages();
                this.newMessage.mtitle = "";
                this.newMessage.content = "";
            });
        },

        // 检查登录状态
        checkLoginStatus() {
            const sno = sessionStorage.getItem("lname");
            this.isLogin = !!sno;
            this.userSno = sno;
        },

        // 跳转到登录页
        goLogin() {
            this.$router.push('/Slogin');
        },

        // 获取课程信息后检查收藏状态
        async getCourse() {
            // 原有的获取课程信息代码...
            if (this.isLogin) {
                await this.checkFavoriteStatus();
            }
        },

        // 检查是否已收藏
        async checkFavoriteStatus() {
            try {

                let para = {
                    sno: this.userSno,
                    cid: this.courseId
                };

                const res = await request.post(base + "/favorites/list?currentPage=1&pageSize=10000", para);
                this.isFavorite = res.resdata.length > 0;
            } catch (error) {
                console.error("检查收藏状态失败", error);
            }
        },

        // 处理收藏/取消收藏
        async handleFavorite() {
            if (!this.isLogin) {
                this.$message.warning("请先登录");
                return;
            }

            try {
                if (this.isFavorite) {

                } else {
                    // 添加收藏
                    await request.post(base + "/favorites/add", {
                        sno: this.userSno,
                        cid: this.courseId,
                        addtime: new Date().toLocaleString()
                    });
                    this.isFavorite = !this.isFavorite;
                    this.$message.success("收藏成功");
                }

            } catch (error) {
                this.$message.error("操作失败");
                console.error("收藏操作失败", error);
            }
        },

        // 修改处理题目数据的方法
        processQuestionData(questions) {
            return questions.map(q => {
                if (!this.isJudgement(q.answer)) {
                    // 解析题目内容，提取选项
                    const parts = q.content.split(/[A-D]\./);
                    const questionText = parts[0].trim();

                    // 提取选项内容
                    const optionMatches = q.content.match(/[A-D]\.(.*?)(?=[A-D]\.|$)/gs);
                    const options = ['A', 'B', 'C', 'D'].map((label, index) => {
                        return {
                            label,
                            content: optionMatches && optionMatches[index]
                                ? optionMatches[index].replace(/^[A-D]\./, '').trim()
                                : ''
                        };
                    });

                    return {
                        ...q,
                        content: questionText, // 只保留题目内容，不包含选项
                        options
                    };
                }
                return q;
            });
        },

        // 提交测试记录
        async submitTestRecord() {
            try {
                // 计算正确���错误数量
                let correctCount = 0;
                let errorCount = 0;
                this.questionList.forEach((q, index) => {
                    if (this.answers[index] === q.answer) {
                        correctCount++;
                    } else {
                        errorCount++;
                    }
                });

                const testRecord = {
                    sno: sessionStorage.getItem("lname"), // 学生学号
                    cid: this.courseId,  // 课程ID
                    score: this.testScore, // 分数
                    addtime: new Date().toLocaleString(), // 添加时间
                    answers: this.answers.join(','), // 答案字符串
                    questionids: this.questionList.map(q => q.qid).join(','), // 题目ID字符串
                    questioncount: this.questionList.length, // 做题数量
                    correctcount: correctCount, // 正确数量
                    errorcount: errorCount // 错误数量
                };

                await request.post(base + "/testrecords/add", testRecord);
                this.$message.success("测试记录已保存");
            } catch (error) {
                console.error("保存测试记录失败", error);
                this.$message.error("保存测试记录失败");
            }
        }
    },
    watch: {
        answers: {
            handler: 'watchAnswers',
            deep: true
        }
    }
};
</script>

<style scoped>
.message-list {
    margin: 20px 0;
}

.message-item {
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.message-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.user-info {
    display: flex;
    align-items: center;
}

.user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 10px;
    object-fit: cover;
}

.username {
    font-size: 14px;
    color: #606266;
    font-weight: 500;
}

.post-time {
    font-size: 12px;
    color: #909399;
}

.message-content {
    padding: 0 10px;
}

.message-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 10px;
}

.message-text {
    font-size: 14px;
    color: #606266;
    line-height: 1.6;
    margin-bottom: 15px;
}

.teacher-reply {
    background: #f8f9fa;
    border-radius: 4px;
    padding: 15px;
    margin-top: 15px;
}

.reply-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    color: #409EFF;
}

.reply-header i {
    margin-right: 5px;
    font-size: 16px;
}

.reply-header span {
    font-size: 14px;
    font-weight: 500;
}

.reply-content {
    color: #606266;
    font-size: 14px;
    line-height: 1.6;
}

.message-form {
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.message-form .el-input {
    margin-bottom: 15px;
}

.message-form .el-button {
    width: 100%;
    margin-top: 10px;
}

.message-form .el-textarea__inner {
    min-height: 100px;
}

.el-table {
    margin-top: 20px;
}

/* 添加视频弹窗样式 */
.el-dialog__body {
    padding: 20px;
}

.el-form-item {
    margin-bottom: 20px;
}

/* 视频弹窗样式 */
.video-dialog :deep(.el-dialog__header) {
    padding: 20px;
    border-bottom: 1px solid #ebeef5;
    margin: 0;
}

.video-dialog :deep(.el-dialog__title) {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
}

.video-dialog :deep(.el-dialog__body) {
    padding: 30px 20px;
}

.video-form {
    margin: 0;
}

.video-title span {
    font-size: 16px;
    font-weight: 500;
    color: #303133;
}

.course-name span {
    color: #606266;
}

.video-container {
    width: 100%;
    background: #000;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.main-video {
    display: block;
    margin: 0 auto;
}

.desc-content {
    padding: 15px;
    background: #f8f9fa;
    border-radius: 4px;
    color: #606266;
    line-height: 1.6;
    font-size: 14px;
    min-height: 80px;
}

.upload-time span {
    color: #909399;
    font-size: 13px;
}

/* 视频控件样式 */
.main-video::-webkit-media-controls-panel {
    background: rgba(0, 0, 0, 0.6);
}

.main-video::-webkit-media-controls-play-button {
    background-color: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
}

.main-video::-webkit-media-controls-timeline {
    background-color: rgba(255, 255, 255, 0.2);
}

.main-video::-webkit-media-controls-current-time-display,
.main-video::-webkit-media-controls-time-remaining-display {
    color: #fff;
}

/* 课件弹窗样式 */
.material-dialog :deep(.el-dialog__header) {
    padding: 20px;
    border-bottom: 1px solid #ebeef5;
    margin: 0;
}

.material-dialog :deep(.el-dialog__title) {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
}

.material-dialog :deep(.el-dialog__body) {
    padding: 30px 20px;
}

.material-form {
    margin: 0;
}

.material-title span {
    font-size: 16px;
    font-weight: 500;
    color: #303133;
}

.material-desc .desc-content {
    padding: 15px;
    background: #f8f9fa;
    border-radius: 4px;
    color: #606266;
    line-height: 1.6;
    font-size: 14px;
    min-height: 80px;
}

.material-file {
    margin: 20px 0;
}

.upload-time span {
    color: #909399;
    font-size: 13px;
}

.login-tip {
    text-align: center;
    padding: 20px;
    color: #909399;
}

.login-tip .el-button {
    color: #409EFF;
    font-weight: bold;
}

/* 测试说明样式 */
.test-intro {
    text-align: center;
    padding: 40px 20px;
}

.test-rules {
    max-width: 500px;
    margin: 20px auto;
    text-align: left;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 8px;
}

.test-rules p {
    margin: 10px 0;
    color: #606266;
}

.test-rules i {
    color: #409EFF;
    margin-right: 8px;
}

/* 题目样式 */
.question-item {
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.question-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.question-number {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
}

.question-type {
    font-size: 14px;
    color: #909399;
    background: #f0f2f5;
    padding: 2px 8px;
    border-radius: 4px;
}

.question-content {
    color: #303133;
    line-height: 1.6;
    margin-bottom: 20px;
}

.answer-section {
    margin-top: 15px;
}

.answer-section .el-radio-group {
    display: flex;
    gap: 20px;
}

.answer-section .el-radio {
    margin-right: 0;
}

/* 选项样式美化 */
.el-radio {
    background: #f8f9fa;
    border-radius: 4px;
    padding: 8px 15px;
    transition: all 0.3s;
}

.el-radio:hover {
    background: #ecf5ff;
}

.el-radio.is-checked {
    background: #409EFF;
}

.el-radio.is-checked .el-radio__label {
    color: #fff;
}

.el-radio__inner {
    display: none;
}

.el-radio__label {
    padding-left: 0;
    font-size: 14px;
    font-weight: 500;
}

/* 测试结果样式 */
.test-result {
    padding: 20px;
}

.score-section {
    text-align: center;
    margin-bottom: 40px;
}

.score-circle {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: #409EFF;
    color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: 0 auto 20px;
}

.score-number {
    font-size: 36px;
    font-weight: bold;
}

.score-label {
    font-size: 14px;
    margin-top: 5px;
}

.score-text {
    font-size: 18px;
    color: #303133;
}

.result-tag {
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
}

.result-tag.correct {
    background: #67C23A;
    color: #fff;
}

.result-tag.wrong {
    background: #F56C6C;
    color: #fff;
}

.answer-analysis {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 4px;
    margin-top: 15px;
}

.correct-text {
    color: #67C23A;
    font-weight: 500;
}

.wrong-text {
    color: #F56C6C;
    font-weight: 500;
}

.analysis-content {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid #EBEEF5;
}

.analysis-content h4 {
    color: #303133;
    margin-bottom: 8px;
}

.test-footer {
    text-align: center;
    margin-top: 30px;
}

.test-header {
    margin-bottom: 20px;
}

.question-count {
    display: block;
    margin-bottom: 10px;
    color: #606266;
}

/* 修改选择题选项样式 */
.choice-question .el-radio-group {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.choice-question .el-radio {
    width: 100%;
    margin-right: 0;
    padding: 10px 15px;
}

.choice-question .el-radio__label {
    white-space: normal;
    line-height: 1.4;
}
</style>
