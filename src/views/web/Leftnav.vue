<template>
    <TopMenu />
    


            
    <div class="sn-breadcrumb-area bg-breadcrumb-1 section-padding-sm" data-white-overlay="7">
        <div class="container">
            <div class="sf-breadcrumb">
                <ul>
                    <li><a href="/index">网站首页</a></li>
                    <li>{{ $route.meta.title }}</li>
                </ul>
            </div>
        </div>
    </div>

    <main class="page-content">
	<!-- My Account Page -->
	<div class="my-account-area section-padding-lg">
		<div class="container">
			<div class="row">
				 <Left />
                
                                  <div class="col-lg-9 order-1 order-lg-2">
                	                  <router-view />
                	                  </div>
			</div>
		</div>
	</div>
	<!--// My Account Page -->
</main>


        
    <Foot />
</template>
<script>
import request, { base } from "../../../utils/http";
import Left from "../../components/Left";
import TopMenu from "../../components/TopMenu";
import Foot from "../../components/Foot";

export default {
    name: "Leftnav",
    components: {
        Left,
        TopMenu,
        Foot,
    },
    data() {
        return {

        };
    },
    mounted() {

    },
    created() {

    },
    methods: {

    },
};
</script>


<style></style>
 

