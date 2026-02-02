let dataList = [];

function getSliders() {
    let page = getParameterByName('page');
    let size = getParameterByName('size');
    if (page === null) {
        page = 1;
    }
    if (size === null) {
        size = 10;
    }
    getAPI(baseUrl + `slider?page=${(page - 1)}&size=${size}`, function (response) {
        let template = `<tr>
                            <td class="serial">__INDEX__</td>
                            <td> <img src='__IMG__' width='150px' /> </td>
                            <td> __TITLE__ </td>
                            <td> __LINK__ </td>
                            <td> __ORDER__ </td>
                            <td> __ENABLE__ </td>
                            <td>
                                <a onclick='editItem(__ID__,__INDEX__)' class='cursor-pointer'><i class="fa fa-pencil fa-lg"></i></a>
                                <a onclick='deleteItem(__ID__)' class='cursor-pointer'><i class="fa fa-times-circle-o fa-lg color-red"></i></a>
                                <a onclick='upItem(__ID__)' class='cursor-pointer'><i class="fa fa-arrow-circle-o-up fa-lg"></i></a>
                                <a onclick='downItem(__ID__)' class='cursor-pointer'><i class="fa fa-arrow-circle-o-down fa-lg"></i></a>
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
                .replace(/__LINK__/g, item.link)
                .replace(/__ORDER__/g, item.orderNumber)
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
    location.href = 'slider-list.html?page=' + page + '&size=' + size;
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
            deleteAPI(baseUrl + 'slider/' + id, function (data) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
                getSliders();
            }, false, function (err) { }, true);
        }
    });
}

function editItem(id, index) {
    let data = dataList[index - 1];
    localStorage.setItem("item_to_edit", JSON.stringify(data));
    location.href = "slider-edit.html";
}

function upItem(id) {
    putAPI(baseUrl + `slider/swap-up/${id}`, null, function (result) {
        showSuccess("Data Updated successfully", 1500);
        getSliders();
    }, false, function (err) {

    }, true)
}
function downItem(id) {
    putAPI(baseUrl + `slider/swap-down/${id}`, null, function (result) {
        showSuccess("Data Updated successfully", 1500);
        getSliders();
    }, false, function (err) {

    }, true)
}