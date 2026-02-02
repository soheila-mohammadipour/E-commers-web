function loadBasketData() {
    let basket = [];
    let basketCookie = getCookie('basket');
    if (basketCookie !== null) {
        basket = JSON.parse(basketCookie);
    }
    if (basket.length === 0) {
        $("#basket-table").html("<tr><td colspan='7'><h3 class='text-center p-3'>Your basket is empty</h3></td></tr>");
        $("#payment-btn").hide();
        return;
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
            "<td><a class='cursor-pointer' " +
            "onclick='deleteFromBasket(" + item.productId + "," + item.colorId + "," + item.sizeId + ")'>" +
            "<i class='bi bi-x-circle'></i></a></td>" +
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

function deleteFromBasket(productId, colorId, sizeId) {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to remove product from your basket?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!"
      }).then((result) => {
        if (result.isConfirmed) {
            deleteFromBasketCookie(productId, colorId, sizeId, loadBasketData);
        }
      });
}

$(document).ready(function () {
    loadBasketData();
});