<template>

                 
  

  <div style="width: 100%;line-height: 30px;text-align: center; padding: 100px;" id="home">


    账号：<b style="color: red;">{{ userLname }}</b>，
    身份：<b style="color: red;">{{ role }}</b><br>



    您好，欢迎使用在线学习平台！<br>


  </div>



 
</template>

<script>
  export default {
    data() {
      return {
        userLname: "",
        role: "",
      };
    },
    mounted() {
      this.userLname = sessionStorage.getItem("userLname");
      this.role = sessionStorage.getItem("role");  

    },
  };

</script>

<style scoped></style>

