
function loadBlogList(page, size) {
    getAPI(baseUrl + "blog?page=" + (page - 1) + "&size=" + size, function (response) {
        let template = '<div class="row"><div class="col"><div class="card mb-3">' +
            '<div class="row g-0"><div class="col-md-3">' +
            '<img src="__IMG__" class="img-fluid rounded-start" alt="__TITLE__">' +
            '</div><div class="col-md-9"><div class="card-body">' +
            '<h5 class="card-title">__TITLE__</h5>' +
            '<p class="card-text">__SUBTITLE__</p>' +
            '<p class="card-text"><small class="text-muted">__DATE__</small></p>' +
            '<a href="article.html?id=__ID__" class="btn btn-primary">Read more...</a>' +
            '</div></div></div></div></div></div>';
        let result = '';
        let data = response.data;
        for (i = 0; i < data.length; i++) {
            let item = data[i];
            let value = template.replace(/__ID__/g, item.id)
                .replace(/__TITLE__/g, item.title)
                .replace(/__SUBTITLE__/g, item.subtitle)
                .replace(/__DATE__/g, item.publishDate)
                .replace(/__IMG__/g, fileUrl + item.image.path);
            result += value;
        }
        $("#blog-holder").html(result);


        let paginationTemplate = '<li class="page-item__CLASS__" onclick="changePage(__NUMBER__)"><span class="page-link">__NUMBER__</span></li>';
        let paginationResult = '';
        for (i = 1; i <= response.totalPages; i++) {
            let currentTemplate = paginationTemplate.replace(/__NUMBER__/g, i);
            if (i == +currentPage) {
                currentTemplate = currentTemplate.replace(/__CLASS__/g, ' active');
            } else {
                currentTemplate = currentTemplate.replace(/__CLASS__/g, '');
            }
            paginationResult += currentTemplate;
        }

        $("#bottom-pagination").html(paginationResult);
    }, true);
}

let currentPage = 1;
let currentSize = 10;

function loadPageInfo() {
    let page = getParameterByName('page');
    let size = getParameterByName('size');
    if (page === null) {
        page = 1;
    }
    if (size === null) {
        size = 10;
    }
    currentPage = page;
    currentSize = size;
}

function changePage(page) {
    location.href = '/blog.html?page=' + page + '&size=' + currentSize;
}


$(document).ready(function () {
    loadPageInfo();
    loadBlogList(currentPage, currentSize);
});