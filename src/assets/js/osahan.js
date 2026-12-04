/*
Template Name: Swiggiweb - Online Food Ordering Website Template
Author: Askbootstrap
Author URI: https://themeforest.net/user/askbootstrap
Version: 1.0
*/
(function($) {
    "use strict"; // Start of use strict
    $(window).on('popstate', function(e) {
        if ($('.modal').hasClass('show')) {
            var activeOpenedModalId2 = $('.modal.show').attr('id');
            $("#" + activeOpenedModalId2).modal('hide');
        }
    });

})(jQuery); // End of use strict
