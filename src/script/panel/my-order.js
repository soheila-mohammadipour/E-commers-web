let dataList = [];

function getOrders() {
    let page = getParameterByName('page');
    let size = getParameterByName('size');
    if (page === null) {
        page = 1;
    }
    if (size === null) {
        size = 10;
    }
    getAPI(baseUrl + `invoice/mine?page=${(page - 1)}&size=${size}`, function (response) {
        let template = `<tr>
                            <td> __ID__ </td>
                            <td> __DATE__ </td>
                            <td> __STATUS__ </td>
                            <td> __AMOUNT__ </td>
                            <td>
                                <a href='my-order-info.html?id=__ID__' class='cursor-pointer'><i class="fa fa-eye fa-lg"></i></a>
                            </td>
                        </tr>`;
        let result = '';
        let data = response.data;
        dataList = data;
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__ID__/g, item.id)
                .replace(/__INDEX__/g, (i + 1))
                .replace(/__DATE__/g, formatDate(item.createDate))
                .replace(/__AMOUNT__/g, item.totalAmount)
                .replace(/__STATUS__/g, item.status == 'Payed' ?
                    '<span class="badge badge-success">Payed</span>' :
                    '<span class="badge badge-danger">InProgress</span>');

            result += value;
        }
        jQuery("#data-holder").html(result);


        let paginationTemplate = '<li class="page-item__CLASS__" onclick="changePage(__NUMBER__,' + size + ')"><span class="page-link">__NUMBER__</span></li>';
        let paginationResult = '';
        for (i = 1; i <= response.totalPages; i++) {
            let currentTemplate = paginationTemplate.replace(/__NUMBER__/g, i);
            if (i == +page) {
                currentTemplate = currentTemplate.replace(/__CLASS__/g, ' active');
            } else {
                currentTemplate = currentTemplate.replace(/__CLASS__/g, '');
            }
            paginationResult += currentTemplate;
        }

        jQuery("#bottom-pagination").html(paginationResult);
    }, true, function (err) {
        console.error(err);
    }, true);
}

function changePage(page, size) {
    location.href = 'my-orders.html?page=' + page + '&size=' + size;
}

function getOrderById() {
    let id = getParameterByName('id');
    getAPI(baseUrl + `invoice/mine/${id}`, function (data) {
        let result = '';
        let totalPrice = 0;
        let totalQuantity = 0;
        let items = data.items;
        for (i = 0; i < items.length; i++) {
            let item = items[i];
            let itemTemplate = "<tr>" +
                "<td scope='row'>" + (i + 1) + "</td>" +
                "<td>" + '<img src=' + fileUrl + item.product.image.path + ' class="rounded me-2" width="70px" />' +
                '<a href="/product.html?id=' + item.product.id + '">' + item.product.title + "</a></td>" +
                "<td><div class='product-color' style='background-color:" + item.color.hex + "'></div></td>" +
                "<td><div class='product-size'>" + item.size.title + "</div></td>" +
                "<td>" + item.product.price + "</td>" +
                "<td>" + item.quantity + "</td>" +
                "</tr>";
            result += itemTemplate;
            totalQuantity += item.quantity;
            totalPrice += (item.quantity * item.product.price);
        }
        jQuery("#order-items-table").html(result);
        let footerTemplate = '<tr><td>#</td><td colspan="2"></td><td>Total</td><td>' +
            totalPrice + '</td><td>' + totalQuantity + '</td></tr>';
        jQuery("#order-items-table-footer").html(footerTemplate);

        let orderInfoResult = '';
        let oitr = `<tr><td>__TITLE__</td><td>__DESC__</td></tr>`;
        orderInfoResult += oitr.replace('__TITLE__', 'Order Number').replace('__DESC__', data.id);
        orderInfoResult += oitr.replace('__TITLE__', 'Status').replace('__DESC__', data.status);
        orderInfoResult += oitr.replace('__TITLE__', 'Create Date').replace('__DESC__', formatDate(data.createDate));
        if (data.payedDate != null) {
            orderInfoResult += oitr.replace('__TITLE__', 'Payed Date').replace('__DESC__', formatDate(data.payedDate));
        }
        orderInfoResult += oitr.replace('__TITLE__', 'Total Amount').replace('__DESC__', data.totalAmount);
        jQuery("#order-info-table-1").html(orderInfoResult);

        orderInfoResult = '';
        orderInfoResult += oitr.replace('__TITLE__', 'FirstName').replace('__DESC__', data.user.firstname);
        orderInfoResult += oitr.replace('__TITLE__', 'LastName').replace('__DESC__', data.user.lastname);
        orderInfoResult += oitr.replace('__TITLE__', 'Username').replace('__DESC__', data.user.username);
        jQuery("#order-info-table-2").html(orderInfoResult);
    }, false, function (err) {
        console.error(err);
    }, true);
}