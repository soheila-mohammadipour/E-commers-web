function loadBasketData() {
    let basket = [];
    let basketCookie = getCookie('basket');
    if (basketCookie !== null) {
        basket = JSON.parse(basketCookie);
    }

    let result = '';
    let totalPrice = 0;
    let totalQuantity = 0;
    for (i = 0; i < basket.length; i++) {
        let item = basket[i];
        let itemTemplate = "<tr>" +
            "<td scope='row'>" + (i + 1) + "</td>" +
            "<td>" + '<img src=' + fileUrl + item.productImage + ' class="rounded me-2" width="70px" />' +
            '<a href="/product.html?id=' + item.productId + '">' + item.productName + "</a></td>" +
            "<td><div class='product-color' style='background-color:" + item.colorHex + "'></div></td>" +
            "<td><div class='product-size'>" + item.sizeTitle + "</div></td>" +
            "<td>" + item.productPrice + "</td>" +
            "<td>" + item.quantity + "</td>" +
            "</tr>";
        result += itemTemplate;
        totalQuantity += item.quantity;
        totalPrice += (item.quantity * item.productPrice);
    }
    $("#basket-table").html(result);
    let footerTemplate = '<tr><td>#</td><td colspan="2"></td><td>Total</td><td>' +
        totalPrice + '</td><td>' + totalQuantity + '</td><td></td></tr>';
    $("#basket-table-footer").html(footerTemplate);
}

$(document).ready(function () {
    let Authority = getParameterByName('Authority');
    let Status = getParameterByName('Status');
    getAPI('https://api.spring.holosen.net/verify?Authority=' + Authority + "&Status=" + Status, function (data) {
        if (data === 'OK') {
            $("#success-trx").show();
        } else {
            $("#failed-trx").show();
        }
    });
    loadBasketData();
    setCookie('basket', null, 0);
});