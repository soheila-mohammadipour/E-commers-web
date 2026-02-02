
function loadProductCategories() {
    getAPI(baseUrl + "product/category", function (data) {
        let template = '<div class="col-md-2">' +
            '<a href="cat/products.html?id=__ID__" class="product-category-item">' +
            '<div class="product-category-image">' +
            '<img width="100%" src="__IMG__">' +
            '</div>' +
            '<h4 class="product-category-title">__TITLE__</h4>' +
            '</a>' +
            '</div>';
        let result = '';
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__ID__/g, item.id)
                .replace(/__TITLE__/g, item.title)
                .replace(/__IMG__/g, fileUrl + item.image.path);
            result += value;
        }
        $("#product-category-holder").html(result);
    });
}

function productFilterChange(type, ele) {
    loadProducts(type, 'products-holder');
    $("#product-filter .list-group-item").each(function () {
        $(this).removeClass('active');
    });
    $(ele).addClass('active');
}

$(document).ready(function () {
    loadProductCategories();
    loadProducts('Newest', 'products-holder');
});