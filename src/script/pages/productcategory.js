
function loadProductsByCategory(categoryId, page, size) {
    getAPI(baseUrl + "product/cat/" + categoryId + "?page=" + (page-1) + "&size=" + size, function (response) {
        let template = '<div class="col">' +
            '<div class="card h-100">' +
            '<img src="__IMG__" class="card-img-top" alt="__TITLE__">' +
            '<div class="card-body">' +
            '<h5 class="card-title">__TITLE__</h5>' +
            '<div class="card-text">__COLORS__ <br/>__SIZES__</div>' +
            '</div>' +
            '<div class="card-footer">' +
            '<small class="text-body-secondary">__DATE__</small>' +
            '<a type="button" href="/product.html?id=__ID__" class="btn btn-primary float-end">Add to basket</a>' +
            '</div>' +
            '</div>' +
            '</div>';
        let result = '';
        let data = response.data;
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
        $("#products-holder").html(result);

        let paginationTemplate = '<li class="page-item__CLASS__" onclick="changePage(__NUMBER__)"><span class="page-link">__NUMBER__</span></li>';
        let paginationResult = '';
        for (i = 1; i <= response.totalPages; i++) {
            let currentTemplate = paginationTemplate.replace(/__NUMBER__/g, i);
            if (i == +currentPage) {
                currentTemplate = currentTemplate.replace(/__CLASS__/g, ' active');
            } else {
                currentTemplate = currentTemplate.replace(/__CLASS__/g, '');
            }
            paginationResult += currentTemplate;
        }

        $("#bottom-pagination").html(paginationResult);

    }, true);
}

let categoryId = 0;
let currentPage = 1;
let currentSize = 10;

function loadPageInfo() {
    categoryId = getParameterByName('id');
    if (categoryId === null) {
        window.history.back();
        return;
    }
    let page = getParameterByName('page');
    let size = getParameterByName('size');
    if (page === null) {
        page = 1;
    }
    if (size === null) {
        size = 10;
    }
    currentPage = page;
    currentSize = size;
}

function changePage(page) {
    location.href = '/cat/products.html?id=' + categoryId + '&page=' + page + '&size=' + currentSize;
}

$(document).ready(function () {
    loadPageInfo();
    loadProductsByCategory(categoryId, currentPage, currentSize);
});