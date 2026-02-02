let baseUrl = 'https://api.spring.holosen.net/api/';
// let baseUrl = 'https://127.0.0.1/api/';
let fileUrl = 'https://api.spring.holosen.net/api/file/';

async function loadTopNav() {
    let ele = document.getElementById("site-top-nav");
    if (ele == undefined && ele == null) {
        return;
    }
    ele.innerHTML = await (await fetch('/template/nav.html')).text();
    getAPI(baseUrl + "nav", function (data) {
        let template = '<li class="nav-item"><a class="nav-link" href="__LINK__">__TITLE__</a></li>';
        let result = '';
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__LINK__/g, item.link)
                .replace(/__TITLE__/g, item.title);
            result += value;
        }
        $("#top-nav").html(result);
    });
}

async function loadContentFooter() {
    let ele = document.getElementById("site-bottom-footer");
    if (ele == undefined && ele == null) {
        return;
    }
    ele.innerHTML = await (await fetch('/template/footer.html')).text();
    getAPI(baseUrl + "content", function (data) {
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            switch (item.keyName) {
                case 'footer_about':
                    $("#footer-about").html(item.valueContent);
                    break;
                case 'address':
                    $("#footer-address").html(item.valueContent);
                    break;
                case 'tel':
                    $("#footer-phone").html(item.valueContent);
                    $("#footer-phone-link").attr('href', 'tel:' + $(item.valueContent).text());
                    break;
                case 'email':
                    $("#footer-mail").html(item.valueContent);
                    $("#footer-mail-link").attr('href', 'mailto:' + $(item.valueContent).text());
                    break;
                case 'twitter_link':
                    $("#footer-x").attr('href', $(item.valueContent).text());
                    break;
                case 'facebook_link':
                    $("#footer-meta").attr('href', $(item.valueContent).text());
                    break;
                case 'linkedin_link':
                    $("#footer-linkedin").attr('href', $(item.valueContent).text());
                    break;
            }
        }
    });

    $("#footer-year").text(new Date().getFullYear());
}

function loadProducts(type, target) {
    let ele = document.getElementById(target);
    if (ele == undefined && ele == null) {
        return;
    }
    getAPI(baseUrl + "product/top/" + type, function (data) {
        let template = '<div class="col">' +
            '<div class="card h-100">' +
            '<img src="__IMG__" class="card-img-top" alt="__TITLE__">' +
            '<div class="card-body">' +
            '<h5 class="card-title">__TITLE__</h5>' +
            '<div class="card-text">__COLORS__ <br/>__SIZES__</div>' +
            '</div>' +
            '<div class="card-footer">' +
            '<small class="text-body-secondary">__DATE__</small>' +
            '<a type="button" href="product.html?id=__ID__" class="btn btn-primary float-end">Add to basket</a>' +
            '</div>' +
            '</div>' +
            '</div>';
        let result = '';
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let colors = '';
            for (c = 0; c < item.colors.length; c++) {
                let color = item.colors[c];
                let colorTemplate = '<div class="product-color" style="background-color:' + color.hex + '"></div>';
                colors += colorTemplate;
            }
            let sizes = '';
            for (s = 0; s < item.sizes.length; s++) {
                let size = item.sizes[s];
                let sizeTemplate = '<div class="product-size">' + size.title + '</div>';
                sizes += sizeTemplate;
            }
            let value = template.replace(/__TITLE__/g, item.title)
                .replace(/__ID__/g, item.id)
                .replace(/__DATE__/g, item.addDate)
                .replace(/__COLORS__/g, colors)
                .replace(/__SIZES__/g, sizes)
                .replace(/__IMG__/g, fileUrl + item.image.path);
            result += value;
        }
        $("#" + target).html(result);
    });
}

function initLoading() {
    var animation = lottie.loadAnimation({
        container: document.getElementById('lottie-container'),
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: '/src/img/loading.json'
    });
}

function showLoading() {
    $("#main-loading").fadeIn();
}

function hideLoading() {
    $("#main-loading").fadeOut();
}

$(document).ready(function () {
    loadTopNav();
    loadContentFooter();
    initLoading();
    setTimeout(function () {
        hideLoading();
    }, 1000);
});

