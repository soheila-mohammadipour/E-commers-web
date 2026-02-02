
function loadProductById(productId) {
    getAPI(baseUrl + "product/" + productId, function (data) {
        productData = data;
        $("#product-title").html(data.title);
        $("#product-price").html("Price: " + data.price + "T");
        $("#product-image").attr('src', fileUrl + data.image.path);
        $("#product-description").html(data.description);
        $("#product-view").html(data.visitCount);
        var mydate = new Date(data.addDate);
        $("#product-date").html(mydate.toDateString());

        let colors = '';
        for (c = 0; c < data.colors.length; c++) {
            let color = data.colors[c];
            let colorTemplate = '<div onclick="changeColor(this,' + color.id + ')" class="product-color cursor-pointer" style="background-color:' + color.hex + '"></div>';
            colors += colorTemplate;
        }
        $("#product-color-holder").html(colors);
        let sizes = '';
        for (s = 0; s < data.sizes.length; s++) {
            let size = data.sizes[s];
            let sizeTemplate = '<div onclick="changeSize(this,' + size.id + ')" class="product-size cursor-pointer">' + size.title + '</div>';
            sizes += sizeTemplate;
        }
        $("#product-size-holder").html(sizes);
    });
}

let productId = 0;
let selectedColor = 0;
let selectedSize = 0;
let productData = null;

function loadPageInfo() {
    productId = getParameterByName('id');
    if (productId === null) {
        window.history.back();
        return;
    }
}

function changeColor(ele, id) {
    selectedColor = id;
    $("#product-color-holder .product-color").each(function () {
        $(this).removeClass('active');
    });
    $(ele).addClass('active');
}

function changeSize(ele, id) {
    selectedSize = id;
    $("#product-size-holder .product-size").each(function () {
        $(this).removeClass('active');
    });
    $(ele).addClass('active');
}

function addToBasket() {
    if (selectedColor === 0) {
        showError('Please select Color');
        return;
    }
    if (selectedSize === 0) {
        showError('Please select Size');
        return;
    }
    let data = {
        productId: +productId,
        colorId: selectedColor,
        sizeId: selectedSize,
        quantity: 1,
        productName: productData.title,
        productPrice: productData.price,
        productImage: productData.image.path
    };
    for (c = 0; c < productData.colors.length; c++) {
        let color = productData.colors[c];
        if (color.id === selectedColor) {
            data.colorHex = color.hex;
            break;
        }
    }

    for (s = 0; s < productData.sizes.length; s++) {
        let size = productData.sizes[s];
        if (size.id === selectedSize) {
            data.sizeTitle = size.title;
            break;
        }
    }

    addToBasketCookie(data);
}

$(document).ready(function () {
    loadPageInfo();
    loadProductById(productId);
});