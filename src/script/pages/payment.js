function loadBasketSummaryData() {
    let basket = [];
    let basketCookie = getCookie('basket');
    if (basketCookie !== null) {
        basket = JSON.parse(basketCookie);
    }
    if (basket.length === 0) {
        location.href = "basket.html";
        return;
    }

    let result = '';
    let totalPrice = 0;
    let totalQuantity = 0;
    for (i = 0; i < basket.length; i++) {
        let item = basket[i];
        let itemTemplate = "<tr>" +
            "<td>" + '<img src=' + fileUrl + item.productImage + ' class="rounded me-2" width="70px" />' +
            '<a href="/product.html?id=' + item.productId + '">' + item.productName + "</a></td>" +
            "<td>" + item.productPrice + "</td>" +
            "<td>" + item.quantity + "</td>" +
            "</tr>";
        result += itemTemplate;
        totalQuantity += item.quantity;
        totalPrice += (item.quantity * item.productPrice);
    }
    $("#basket-table").html(result);
    let footerTemplate = '<tr><td>Total</td><td>' +
        totalPrice + '</td><td>' + totalQuantity + '</td></tr>';
    $("#basket-table-footer").html(footerTemplate);
}


function loadPaymentGateways() {
    getAPI(baseUrl + "payment/gateways", function (data) {
        let result = '';
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            result += "<option value='" + item.name + "'>" + item.description + "</option>";
        }
        $("#gateway").append(result);
    });
}

function goToPayment() {
    let username = $("#username").val();
    if (username === null || username === '') {
        showError("Please enter username");
        return;
    }
    let data = {
        firstname: $("#firstname").val(),
        lastname: $("#lastname").val(),
        username: $("#username").val(),
        password: $("#password").val(),
        email: $("#email").val(),
        mobile: $("#mobile").val(),
        tel: $("#tel").val(),
        address: $("#address").val(),
        postalCode: $("#postalCode").val(),
        items: [],
        gateway: $("#gateway").val()
    };


    let basket = [];
    let basketCookie = getCookie('basket');
    if (basketCookie !== null) {
        basket = JSON.parse(basketCookie);
    }
    for (i = 0; i < basket.length; i++) {
        let item = basket[i];
        data.items.push({
            productId: item.productId,
            colorId: item.colorId,
            sizeId: item.sizeId,
            quantity: item.quantity
        });
    }

    let token = getCookie('token');
    let sendToken = token != null;
    postAPI(baseUrl + 'payment/goToPayment', data, function (response) {
        console.log(response);
        location.href = response;
    }, false, function (err) {
        console.error(err);
        showError(err.responseText);
    }, sendToken);
}

function loadCurrentUserInfo() {
    let token = getCookie('token');
    if (token != undefined && token != null && token != '') {
        getAPI(baseUrl + 'panel/user/get-info', function (data) {
            dataItem = data;
            jQuery("#firstname").val(data.customer.firstname);
            jQuery("#lastname").val(data.customer.lastname);
            jQuery("#username").val(data.username);
            jQuery("#username").hide();
            jQuery("#username-lbl").hide();
            jQuery("#password").hide();
            jQuery("#password-lbl").hide();
            jQuery("#mobile").val(data.mobile);
            jQuery("#email").val(data.email);
            jQuery("#tel").val(data.customer.tel);
            jQuery("#address").val(data.customer.address);
            jQuery("#postalCode").val(data.customer.postalCode);
        }, false, function (err) {
            console.error(err);
        }, true);
    }
}

$(document).ready(function () {
    loadBasketSummaryData();
    loadPaymentGateways();
    loadCurrentUserInfo();
});