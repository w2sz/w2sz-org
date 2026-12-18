// JavaScript for LeftBanner component
function fix_left_banner_pos() {
    //
    // Fix positioning of the left banner content
    //

    // Check if content extends past page
    //     True when body div height > (document height - navibar height)
    // If so, disable absolute positioning of footer and let the browser push it to the bottom
    var navibar = document.getElementById("navbar");
    var left_banner = document.getElementById("left_banner_content_lower");
    var left_banner_upper = document.getElementById("left_navigation_items");
    var left_banner_upper_height = 0;
    if (left_banner_upper != null) {
        left_banner_upper_height = left_banner_upper.offsetHeight;
    }
    var page_content = document.getElementById("page_content");
    var body = document.getElementsByTagName("body")[0];
    if (document.documentElement.scrollHeight > document.documentElement.clientHeight) {
        left_banner.style.position = "sticky";
        left_banner.style.paddingLeft = "0";
        body.style.height = "fit-content";
    }
    // This function goes both ways so it should set it back otherwise
    else {
        left_banner.style.position = "absolute";
        left_banner.style.paddingLeft = "47.5px";
        body.style.height = "";
    }

    // At a certain height, make the solar data panel disappear
    if (body.offsetHeight-navibar.offsetHeight-left_banner_upper_height <= 530 ||
        window.innerHeight-navibar.offsetHeight-left_banner_upper_height <= 530) {
        document.getElementById("solar_data").style.display = "none";
    }
    else {
        document.getElementById("solar_data").style.display = "block";
    }
}

window.onload = function () {
    fix_left_banner_pos();
};

window.onresize = function () {
    fix_left_banner_pos();
};
