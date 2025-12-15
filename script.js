
    function slowScrool(id)
    {
        $('html, body').animate({
            scrollTop: $(id).offset().top
        }, 500);
    }


    function scrollToTop() {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    }
    

    function checkVisibility() {
        var windowTop = $(window).scrollTop();
        var windowBottom = windowTop + $(window).height();

        $('.fade-in:not(.revealed)').each(function() {
            var elementTop = $(this).offset().top;
            
            if (elementTop < windowBottom * 0.95) { 
                $(this).addClass('revealed');
            }
        });
        
        $('.benefit-item:not(.revealed)').each(function(index) {
            var elementTop = $(this).offset().top;
            var delay = index * 100; 

            if (elementTop < windowBottom * 0.95) {
                var $element = $(this);
                setTimeout(function() {
                    $element.addClass('revealed');
                }, delay);
            }
        });
    }

    $(document).on("scroll", function()
    {
        var scrollPos = $(window).scrollTop();
        
        if(scrollPos === 0) {
            $("header").removeClass("fixed");
        } else {
            $("header").addClass("fixed"); 
        }
        
        if (scrollPos > 300) {
            $("#scroll-to-top").fadeIn();
        } else {
            $("#scroll-to-top").fadeOut();
        }
        
        checkVisibility();
    });

    $(document).ready(function() {
        
        setTimeout(function() {
            $('html, body').scrollTop(0);
        }, 10);
        
        $("#scroll-to-top").click(scrollToTop);

        $("#logo").off('click').on('click', function() {
            window.location.href = '/'; 
        });

        checkVisibility(); 

    const hamburger = $('#hamburger-menu');
    const navMenu = $('#about');

    hamburger.on('click', function() {
        navMenu.toggleClass('active');
        hamburger.toggleClass('is-active');

        if (navMenu.hasClass('active')) {
            $('body').css('overflow', 'hidden');
        } else {
            $('body').css('overflow', 'auto');
        }
    });

    navMenu.find('a').on('click', function() {
        navMenu.removeClass('active');
        hamburger.removeClass('is-active');
        $('body').css('overflow', 'auto');
    });

    });

    $(window).on('load', function() {
        $('html, body').scrollTop(0);
        checkVisibility(); 
    });

    document.getElementById('registration-form').addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    if (confirm("Registrácia bola úspešná! Kliknite OK pre prechod na hlavnú stránku.")) {
        window.location.href = "index.html"; 
    }
});

