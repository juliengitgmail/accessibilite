
(function($) {

    /**
     * Gestionnaire du spécifique sur site
     */
    var website = {

        /**
         * Méthode déclenchée une seule fois au chargement du site
         */
        init: function() {
            var self = this;

            // On connecte les écouteurs permanents de la navigation
            $(document)
                .on('jadro_navigation.navigate.before', function() {
                    self.beforeLoad();
                })
                .on('jadro_navigation.navigate.after', function() {
                    self.afterLoad();
                })
                .on('click', '.l-footer-social-links .btn.logo-tripadvisor, .close-tripadvisor', function(e) {
                    $('.tripadvisor-widget-container').toggleClass('open-widget');
                    $('.facebook-widget-container').removeClass('open-widget');
                    e.preventDefault();
                })
                .on('click', '.l-footer-social-links .btn.pop-facebook, .close-facebook', function(e) {
                    $('.facebook-widget-container').toggleClass('open-widget');
                    $('.tripadvisor-widget-container').removeClass('open-widget');
                    e.preventDefault();
                })
            ;

            // Connection du gestionnaire de redimensionnement
            $(window).resize(_.debounce(self.resizeHandler, 1000));

            // Déclenche la méthode pour le chargement de la première page
            self.afterLoad();
        },

        /**
         * Méthode déclenchée avant chaque chargement de page (sauf la première page)
         */
        beforeLoad: function() {

            // Fermeture de l'aside
            $('body').removeClass('open-aside');
        },

        /**
         * Méthode déclenchée après chaque chargement de chaque page (même la première)
         */
        afterLoad: function() {
            Apy.OpenStreetMap.init();
            // Initialisation des pages listes d'actu ou d'offre
            this.initItemLists();

            this.removeRemote();
            // resize
            setTimeout(this.resizeHandler, 1000);

             $("html, body").scrollTop(0);

            if ( ($('body').hasClass('page-gallery')) || ($('body').hasClass('page-offer')) || ($('section:first-child .full-gallery').length == 0) ) {
                $('body').removeClass('open-aside');
            };
        },

        /**
         * Cette méthode est appelée à chaque changement de taille du navigateur
         */
        resizeHandler: function() {


            // Ajustement de la taille des galeries plein ecran
            $('.full-gallery').Gallery('resize');
        },

        /**
         * Fonction qui initialise un comportement spécifique ajouté sur les listes d'offres ou d'actualité.
         * Un bouton permet permet d'afficher la description complète de l'offre ou de l'actu directement depuis la liste
         */
        initItemLists: function() {

            $('.toggle-item-details').on('click', function(e) {
                var $link = $(this),
                    $box = $link.parents('.toggle-content').first().find('.toggle-box');

                $box.toggleClass('open-box');

                // On place le bon libellé sur le bouton en fonction de sonn état
                if ($box.hasClass('open-box')) {
                    $link.data('open-label', $link.html());
                    $link.html($link.data('close-label'));
                } else {
                    $link.html($link.data('open-label'));
                }

                $(Jadro.Plugins.MasonryList.SELECTORS.ALL).masonry_list('refresh');
                e.preventDefault();
            });
        },

        /*
        * cache la remote, les bullets ou thumbnails 
        * si une galerie ne contient qu'une image
        */
        removeRemote: function() {
            $('.container-gallery').each(function(){
                var nbSlide = $(this).find('.rsSlide').length;

                if(nbSlide == 1) {
                    $(this).find('.gallery-remote-control').css('display', 'none');
                    $(this).find('.rsNav.rsBullets').css('display', 'none');
                    $(this).find('.rsThumbs').css('display', 'none');

                    $(this).addClass('lonely-img');
                }
            });
        } 

    };

    /**
     * Initialisation du gestionnaire de site
     */
    $(document).ready(function() {
        website.init();

        $(document).on('click', '.btn-esp, .btn-gmap', function(e) {
            var $mainSection = $('main section'),
                firstPanel = $mainSection.first(),
                secondPanel = $mainSection.eq(1),
                scrollTop = Math.max($('body').scrollTop(), $('html').scrollTop());
                

            if ($('.scrolled, .page-map') )  {
                lHeader = $('.l-header').height() - 46 ;
            } else {
                lHeader = $('.l-header').height();
            };

            $('body').removeClass('open-aside');
            if (secondPanel.length > 0) {
                // body.animate({scrollTop:0}, '100');
                $('html,body').animate({scrollTop:(secondPanel.position().top - lHeader ) }, 500 * (secondPanel.position().top - scrollTop) / firstPanel.height());
                // $('html,body').scrollTo(secondPanel.position().top - $lHeader.height(), 1500 * (secondPanel.position().top - scrollTop) / firstPanel.height() - $lHeader.height());
            } else {
                footer.scroll('footer');
            }
            e.preventDefault();
        });

        // FONCTION QUI RELOAD LA PAGE AU CHANGEMENT DE MEDIAQUERY
        $(document).on('detectMediaQueries.change', function() {
            //console.log('mediaQuery change');
            window.location.reload();
        });
    });

})(jQuery);


(function($) {
    'use strict';

    /**
     * Méthode déclenchée au scroll sur la page pour fermer l'aside après la première section
     */

    var onPageScroll = function(scroll) {

        var hauteurMax = $('section:first-child').height();

        if(scroll >= hauteurMax && $(window).width() > 991 && !($('body').hasClass('scrolled'))) {
            $('body').removeClass('open-aside');
            $('body').addClass('scrolled');
        } else if (scroll <= hauteurMax) {
            $('body').removeClass('scrolled');
        };

    };


    $(document).ready(function() {
        $(document).scroll(function(){
            onPageScroll($(document).scrollTop());
        });

    });

})(jQuery);
