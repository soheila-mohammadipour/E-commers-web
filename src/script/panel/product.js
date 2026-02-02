let dataList = [];

function getProducts() {
    let cid = getParameterByName('cid');
    if (cid == undefined || cid == null || cid == '' || cid <= 0) {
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
    getAPI(baseUrl + `product/cat/${cid}?page=${(page - 1)}&size=${size}`, function (response) {
        let template = `<tr>
                            <td class="serial">__INDEX__</td>
                            <td> <img src='__IMG__' width='150px' /> </td>
                            <td> __TITLE__ </td>
                            <td> __PRICE__ </td>
                            <td> __ENABLE__ <br/> __EXISTS__ <br/> __VISIT__ </td>
                            <td>
                                <a onclick='editItem(__ID__,__INDEX__)' class='cursor-pointer'><i class="fa fa-pencil fa-lg"></i></a>
                                <a onclick='deleteItem(__ID__)' class='cursor-pointer'><i class="fa fa-times-circle-o fa-lg color-red"></i></a>
                                <a onclick='viewProduct(__ID__)' class='cursor-pointer'><i class="fa fa-eye fa-lg"></i></a>
                            </td>
                        </tr>`;
        let result = '';
        let data = response.data;
        dataList = data;
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__ID__/g, item.id)
                .replace(/__TITLE__/g, item.title)
                .replace(/__PRICE__/g, item.price)
                .replace(/__VISIT__/g, item.visitCount)
                .replace(/__ENABLE__/g, item.enable ?
                    '<span class="badge badge-success">Enabled</span>' :
                    '<span class="badge badge-danger">Disabled</span>')
                .replace(/__EXISTS__/g, item.enable ?
                    '<span class="badge badge-success mt-1 mb-1">Exists</span>' :
                    '<span class="badge badge-danger mt-1 mb-1">notExists</span>')
                .replace(/__INDEX__/g, (i + 1))
                .replace(/__IMG__/g, fileUrl + item.image.path);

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
    location.href = 'product-category-list.html?page=' + page + '&size=' + size;
}

function editItem(id, index) {
    let data = dataList[index - 1];
    localStorage.setItem("item_to_edit", JSON.stringify(data));
    let cid = getParameterByName('cid');
    localStorage.setItem("product_cid", cid);
    location.href = "product-edit.html";
}

function loadProducts(id) {
    location.href = "product-list.html?cid=" + id;
}

function viewProduct(id) {
    window.open("/product.html?id=" + id);
}

function deleteItem(id) {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to delete this item?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#808080",
        cancelButtonColor: "#d33",
        confirmButtonText: `
          <i class="fa fa-thumbs-up"></i> Yes Delete it!
        `,
        cancelButtonText: `
          <i class="fa fa-thumbs-down"></i> No.
        `,

    }).then((result) => {
        if (result.isConfirmed) {
            deleteAPI(baseUrl + 'product/' + id, function (data) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
                getProducts();
            }, false, function (err) { }, true);
        }
    });
}

function goToAddProduct() {
    let cid = getParameterByName('cid');
    localStorage.setItem("product_cid", cid);
    location.href = "product-add.html";
}

function fillColors(selectedData) {
    getAPI(baseUrl + `color?page=0&size=1000`, function (data) {
        for (let i = 0; i < data.length; i++) {
            let item = data[i];
            let template = `<option __SELECTED__ style='color:${item.hex}' value='${item.id}'>${item.name}</option>`;
            if (selectedData != undefined && selectedData != null &&
                selectedData.filter(x => x.id == item.id).length > 0) {
                template = template.replace('__SELECTED__', 'selected="selected"');
            } else {
                template = template.replace('__SELECTED__', '');
            }
            jQuery("#colors").append(template);
        }
    }, false, function (err) {
        console.error(err);
    }, true);
}

function fillSizes(selectedData) {
    getAPI(baseUrl + `size?page=0&size=1000`, function (data) {
        for (let i = 0; i < data.length; i++) {
            let item = data[i];
            let template = `<option __SELECTED__ value='${item.id}'>${item.title}</option>`;
            if (selectedData != undefined && selectedData != null &&
                selectedData.filter(x => x.id == item.id).length > 0) {
                template = template.replace('__SELECTED__', 'selected="selected"');
            } else {
                template = template.replace('__SELECTED__', '');
            }
            jQuery("#sizes").append(template);
        }
    }, false, function (err) {
        console.error(err);
    }, true);
}

function backToList(){
    let cid = localStorage.getItem('product_cid');
    location.href = "product-list.html?cid=" + cid;    
}
