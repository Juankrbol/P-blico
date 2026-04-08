a.StdBtnHvid{
	color: #FFFFFF;
	text-decoration:none;
	font-size: 10px;
}

a.StdBtnHvid:hover{
	color: #FFFFFF;
	text-decoration:none;
	font-size: 10px;	
}

a.StdBtnSort{
	color: #000000;
	text-decoration:none;
	font-size: 10px;	
}

a.StdBtnSort:hover{
	color: #000000;
	text-decoration:none;
	font-size: 10px;	
}

.btn_std * {
	margin: 0px; 
	padding:0px;
}

.btn_fat * {
	margin: 0px; 
	padding:0px;
}

.btn_std {
	text-decoration: none;
	font-size: 10px;
	font-family: Trebuchet MS;
	font-weight: normal;
	text-align: left;
	color: #ffffff;
	cursor:pointer; 
	line-height:17px;
	background:url(/pages/art/standard_knapper/knap.gif);
	background-position:left bottom;
	background-repeat: no-repeat;
	vertical-align:middle;
	display:block;
	text-decoration:none;
	height:18px;
	overflow:hidden;
	width:106px;
}

.btn_std span { 
	background:url(/pages/art/standard_knapper/knap.gif);
	background-position:right bottom;
	background-repeat: no-repeat;
	height:18px;
	margin-left:3px;
	line-height:17px;
	display:block;
}


a.btn_std:hover {color: #ffffff;background-position:left center;}
a.btn_std:hover span {color: #ffffff;background-position:right center;}

a.btn_sel {color: #000000;background-position:left top;}
.btn_sel span  {color: #000000;background-position:right top;}
a.btn_sel:hover {color: #000000;background-position:left top;}
a.btn_sel:hover span {color: #000000;background-position:right top;}

.btn_double { width:233px; }
.btn_medium { width:164px; }
.btn_small { width: 79px; }
.btn_bold span { font-weight: bold; }
.btn_center span { text-align: center; }

.btn_fat {
	background-image: url(/pages/art/standard_knapper/knap_green_fat.gif);
	height:41px;
}

.btn_fat span { 
	background-image: url(/pages/art/standard_knapper/knap_green_fat.gif);
	height:41px;
}

.btn_blue, .btn_blue span { background-image: url(/pages/art/standard_knapper/knap_blue.gif); }
.btn_green, .btn_green span { background-image: url(/pages/art/standard_knapper/knap_green.gif); }
.btn_grey, .btn_grey span { background-image: url(/pages/art/standard_knapper/knap_grey.gif); }
.btn_red, .btn_red span { background-image: url(/pages/art/standard_knapper/knap_red.gif); }

.btn_blue_fat, .btn_blue_fat span { background-image: url(/pages/art/standard_knapper/knap_blue_fat.gif); }
.btn_green_fat, .btn_green_fat span { background-image: url(/pages/art/standard_knapper/knap_green_fat.gif); }
.btn_grey_fat, .btn_grey_fat span { background-image: url(/pages/art/standard_knapper/knap_grey_fat.gif); }
.btn_red_fat, .btn_red_fat span { background-image: url(/pages/art/standard_knapper/knap_red_fat.gif); }


/* image upload button's styles */
.upload_image_button {
	width: 100px;
	margin-top: 10px;
	text-align: center; 
}


/* global style for variable width buttons */
a.var_btn_std, a.var_btn_std span {
	height: 25px;
	background-image: url(/pages/art/var_standard_buttons/blue_button.png); background-repeat: no-repeat;
	color: #fff; font-size: 14px; font-weight: bold; text-decoration: none; line-height: 22px;
	cursor: pointer;
}
a.var_btn_std {
	display: inline-block;
	padding-right: 20px;
	background-position: right -25px;
}
a.var_btn_std:hover {
	background-position: right -75px;
	color: #fff; font-size: 14px; font-weight: bold; text-decoration: none; line-height: 22px;
}
a.var_btn_std_disabled, a.var_btn_std_disabled:hover {
	background-position: right -125px;
}
a.var_btn_std span {
	display: block;
	padding-left: 18px;
	background-position: left 0;
}
a.var_btn_std:hover span {
	background-position: left -50px;
}
a.var_btn_std_disabled span, a.var_btn_std_disabled:hover span {
	background-position: left -100px;
}
* html a.var_btn_std span {
	display: inline;
	zoom: 1;
}


a.var_btn_blue, a.var_btn_blue span { background-image: url(/pages/art/var_standard_buttons/blue_button.png); }
a.var_btn_black, a.var_btn_black span { background-image: url(/pages/art/var_standard_buttons/black_button.png); }
a.var_btn_green, a.var_btn_green span { background-image: url(/pages/art/var_standard_buttons/green_button.png); }
a.var_btn_red, a.var_btn_red span { background-image: url(/pages/art/var_standard_buttons/red_button.png); }
a.var_btn_yellow, a.var_btn_yellow span { background-image: url(/pages/art/var_standard_buttons/yellow_button.png); }

a.var_btn_green_arrow, a.var_btn_green_arrow span { background-image: url(/pages/art/var_standard_buttons/green_arrow_button.png); }
a.var_btn_green_arrow span { padding-left: 30px; }
a.var_btn_green_arrow_r, a.var_btn_green_arrow_r span { background-image: url(/pages/art/var_standard_buttons/green_arrow_button_right.png); }
a.var_btn_small, a.var_btn_small span { line-height: 20px;}
a.var_btn_small {padding-right: 12px;}
a.var_btn_green_arrow_r { padding-right: 28px; }
a.var_btn_blue_arrow, a.var_btn_blue_arrow span { background-image: url(/pages/art/var_standard_buttons/blue_arrow_button.png); }
a.var_btn_blue_arrow span { padding-left: 26px; }

a.var_btn_ghost, a.var_btn_ghost span { background-image: url(/pages/art/var_standard_buttons/ghost_button.png); cursor: default; }
