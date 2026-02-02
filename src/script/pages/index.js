
function loadSlider() {
    getAPI(baseUrl + "slider", function (data) {
        let template = '<div class="swiper-slide"><a href="__LINK__">' +
            '<img src="__IMG__" width="100%"/>' +
            '<h3 class="slider-title">__TITLE__</h3>' +
            '</a></div>';
        let result = '';
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__LINK__/g, item.link)
                .replace(/__TITLE__/g, item.title)
                .replace(/__IMG__/g, fileUrl + item.image.path);
            result += value;
        }
        $("#main-slider").html(result);
    });
}

$(document).ready(function () {
    loadSlider();
    loadProducts('Newest', 'new-products-holder');
    loadProducts('Popular', 'popular-products-holder');
    const swiper = new Swiper('.swiper', {
        speed: 1000,
        effect: 'slide',
        spaceBetween: 20,
        autoplay: {
            delay: 5000,
        },
    });
});