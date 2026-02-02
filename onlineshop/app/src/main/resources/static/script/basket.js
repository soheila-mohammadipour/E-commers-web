function addToBasketCookie(data) {
    if (data === undefined || data === null) {
        showError("Invalid Input for data");
        return;
    }
    if (data.colorId === null || data.colorId === 0) {
        showError("Please select color");
        return;
    }
    if (data.sizeId === null || data.sizeId === 0) {
        showError("Please select size");
        return;
    }
    if (data.productId === null || data.productId === 0) {
        showError("Please select ProductId");
        return;
    }

    let basket = [];
    let basketCookie = getCookie('basket');
    if (basketCookie !== null) {
        basket = JSON.parse(basketCookie);
    }

    let found = false;
    for (i = 0; i < basket.length; i++) {
        let item = basket[i];
        if (item.productId === data.productId &&
            item.colorId === data.colorId &&
            item.sizeId === data.sizeId
        ) {
            item.quantity += data.quantity;
            found = true;
            break;
        }
    }
    if (!found) {
        basket.push(data);
    }

    setCookie('basket', JSON.stringify(basket), 10);
    showSuccess("Product added to basket");
}


function deleteFromBasketCookie(productId, colorId, sizeId, callBack) {
    let basket = [];
    let basketCookie = getCookie('basket');
    if (basketCookie !== null) {
        basket = JSON.parse(basketCookie);
    }

    for (i = 0; i < basket.length; i++) {
        let item = basket[i];
        if (item.productId === productId &&
            item.colorId === colorId &&
            item.sizeId === sizeId
        ) {
            basket.splice(i, 1);
            break;
        }
    }

    setCookie('basket', JSON.stringify(basket), 10);
    showSuccess("Item removed from basket");

    if (callBack !== undefined && callBack !== null) {
        callBack();
    }
}