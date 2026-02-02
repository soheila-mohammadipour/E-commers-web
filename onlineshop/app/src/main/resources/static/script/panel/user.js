let dataList = [];

function getUsers() {
    let page = getParameterByName('page');
    let size = getParameterByName('size');
    if (page === null) {
        page = 1;
    }
    if (size === null) {
        size = 10;
    }
    getAPI(baseUrl + `user?page=${(page - 1)}&size=${size}`, function (response) {
        let template = `<tr>
                            <td class="serial">__INDEX__</td>
                            <td> __USER__ </td>
                            <td> __NAME__ </td>
                            <td> <span class='badge badge-primary mb-1'>__EMAIL__</span>
                             <br/> <span class='badge badge-primary'>__MOBILE__</span> </td>
                            <td> __ROLE__ </td>
                            <td> __ENABLE__ </td>
                            <td>
                                <a onclick='changePass(__ID__,__INDEX__)' class='cursor-pointer'><i class="fa fa-lock fa-lg"></i></a>
                            </td>
                        </tr>`;
        let result = '';
        let data = response.data;
        dataList = data;
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let roles = '';
            for (r = 0; r < item.roles.length; r++) {
                roles += `<span class='badge badge-success mb-1'>${item.roles[r].name}</span>`;
            }
            let value = template.replace(/__ID__/g, item.id)
                .replace(/__USER__/g, item.username)
                .replace(/__INDEX__/g, (i + 1))
                .replace(/__NAME__/g, `${item.customer.firstname} ${item.customer.lastname}`)
                .replace(/__ENABLE__/g, item.enable ?
                    '<i class="color-green fa-lg fa fa-check-circle"></i>' :
                    '<i class="fa fa-times-circle fa-lg color-red"></i>')
                .replace(/__EMAIL__/g, item.email)
                .replace(/__MOBILE__/g, item.mobile)
                .replace(/__ROLE__/g, roles);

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
    location.href = 'user-list.html?page=' + page + '&size=' + size;
}

function changePass(id, index) {
    let data = dataList[index - 1];
    localStorage.setItem("item_to_edit", JSON.stringify(data));
    location.href = "user-changepass.html";
}
