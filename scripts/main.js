$(document).ready(function() { 

    //Fades in the logo on scroll only for tablet and mobile version
    function handleScrollBehavior() {
        if (window.innerWidth < 1200) {
            $(window).on("scroll.home", function () {
                if ($(window).scrollTop() > 0) {
                    $(".homeLink").css({
                        "background-color": "black",
                        "opacity": "1"
                    });
                } else {
                    $(".homeLink").css({
                        "background-color": "transparent",
                        "opacity": "0.5"
                    });
                }
            });
        } else {
            $(window).off("scroll.home");
        }
    }

    handleScrollBehavior();
    $(window).on("resize", handleScrollBehavior);

});