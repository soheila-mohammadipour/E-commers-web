
function loadBlogById(blogId) {
    getAPI(baseUrl + "blog/" + blogId, function (data) {
        $("#blog-title").html(data.title);
        $("#blog-subtitle").html(data.subtitle);
        $("#blog-image").attr('src', fileUrl + data.image.path);
        $("#blog-description").html(data.description);
        $("#blog-view").html(data.visitCount);
        var mydate = new Date(data.publishDate);
        $("#blog-date").html(mydate.toDateString());
    });
}

let blogId = 0;

function loadPageInfo() {
    blogId = getParameterByName('id');
    if (blogId === null) {
        window.history.back();
        return;
    }
}

$(document).ready(function () {
    loadPageInfo();
    loadBlogById(blogId);
});