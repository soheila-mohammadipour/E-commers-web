let dataList = [];

function getProductCategories() {
    let page = getParameterByName('page');
    let size = getParameterByName('size');
    if (page === null) {
        page = 1;
    }
    if (size === null) {
        size = 10;
    }
    getAPI(baseUrl + `product/category?page=${(page - 1)}&size=${size}`, function (response) {
        let template = `<tr>
                            <td class="serial">__INDEX__</td>
                            <td> <img src='__IMG__' width='150px' /> </td>
                            <td> __TITLE__ </td>
                            <td> __ENABLE__ </td>
                            <td>
                                <a onclick='editItem(__ID__,__INDEX__)' class='cursor-pointer'><i class="fa fa-pencil fa-lg"></i></a>
                                <a onclick='loadProducts(__ID__)' class='cursor-pointer'><i class="fa fa-cubes fa-lg"></i></a>
                            </td>
                        </tr>`;
        let result = '';
        let data = response.data;
        dataList = data;
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__ID__/g, item.id)
                .replace(/__TITLE__/g, item.title)
                .replace(/__INDEX__/g, (i + 1))
                .replace(/__ENABLE__/g, item.enable ?
                    '<i class="color-green fa-lg fa fa-check-circle"></i>' :
                    '<i class="fa fa-times-circle fa-lg color-red"></i>')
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
    location.href = "product-category-edit.html";
}

function loadProducts(id) {
    location.href = "product-list.html?cid=" + id;
}

