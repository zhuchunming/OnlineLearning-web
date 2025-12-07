<template>
    <TopMenu />
    


         


                <main class="page-content">
            	<!-- Account Page Area -->
            	<div class="account-page-area section-padding-lg" style="
                padding-top: 30px;
            ">
            		<div class="container">
            			<div class="row">
            			  <Menu />
            
            				<div class="col-lg-9">
            					<div class="tab-content myaccount-tab-content" id="account-page-tab-content">
            						
            						<div class="tab-pane fade  active show" id="account-orders">
            							<div class="myaccount-orders">
            								<h5 class="small-title">
            									{{ $route.meta.title }}
            								</h5>
            								<div class="table-responsive" style="min-height:400px;">
            									  <router-view />
            								</div>
            							</div>
            						</div>
            						
            						
            					</div>
            				</div>
            			</div>
            		</div>
            	</div>
            	<!--// Account Page Area -->
            </main>


        
    <Foot />
</template>
<script>
import request, { base } from "../../../utils/http";
import Menu from "../../components/Menu";
import TopMenu from "../../components/TopMenu";
import Foot from "../../components/Foot";

export default {
    name: "Menunav",
    components: {
        TopMenu,
        Foot,
        Menu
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
 

