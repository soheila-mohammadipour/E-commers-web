let baseUrl = 'https://api.spring.holosen.net/api/panel/';
// let baseUrl = 'https://127.0.0.1/api/panel/';
let fileUrl = 'https://api.spring.holosen.net/api/file/';

let CURRENT_NAV_ITEM = 'dashboard';
let CURRENT_PERMISSION = '';

let uploadedFile = null;

async function loadNavTemplate() {
    let ele = document.getElementById("left-nav-holder");
    if (ele == undefined && ele == null) {
        return;
    }
    ele.innerHTML = await (await fetch('/panel/template/nav.html')).text();
    jQuery("#nav-" + CURRENT_NAV_ITEM).addClass("active");
    checkNavigationPermissions();
}

async function loadHeaderTemplate() {
    let ele = document.getElementById("top-header-holder");
    if (ele == undefined && ele == null) {
        return;
    }
    ele.innerHTML = await (await fetch('/panel/template/header.html')).text();
}

async function loadFooterTemplate() {
    let ele = document.getElementById("bottom-footer-holder");
    if (ele == undefined && ele == null) {
        return;
    }
    ele.innerHTML = await (await fetch('/panel/template/footer.html')).text();
    jQuery("#footer-year").text(new Date().getFullYear());
}

jQuery(document).ready(function () {
    let token = getCookie("token");
    if (token == null) {
        location.href = "/login.html";
    }
    // if (!hasPermission(CURRENT_PERMISSION)) {
    //     location.href = '/panel/index.html';
    //     return;
    // }

    loadNavTemplate();
    loadHeaderTemplate();
    loadFooterTemplate();
});


async function loadUploader() {
    let ele = document.getElementById("file-upload-holder");
    if (ele == undefined && ele == null) {
        return;
    }
    ele.innerHTML = await (await fetch('/panel/template/file-uploader.html')).text();
}

function uploadFileToServer() {
    let fileInput = jQuery("#file")[0];
    let file = fileInput.files[0];

    let formData = new FormData();
    formData.append('file', file);

    let token = getCookie('token');

    jQuery("#btn-uploader").hide();
    jQuery.ajax({
        url: baseUrl + 'file/upload',
        type: 'POST',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        data: formData,
        processData: false,
        contentType: false,
        success: function (response) {
            uploadedFile = response.data;
            jQuery("#upload-result").html(JSON.stringify(uploadedFile));
            jQuery("#upload-result").slideDown();
            jQuery("#btn-uploader").show();
            console.log(response);
        },
        error: function (x, s, e) {
            console.error(e);
        }
    })
}

function hasPermission(perm) {
    let permissions = JSON.parse(localStorage.getItem('permissions'));
    return permissions.filter(x => x.name === perm).length > 0;
}

function checkNavigationPermissions() {
    if (!hasPermission('nav_management')) {
        jQuery("#nav-navigation").remove();
        jQuery("#nav-site-mg").remove();
    }
    if (!hasPermission('content_management')) {
        jQuery("#nav-content").remove();
    }
    if (!hasPermission('slider_management')) {
        jQuery("#nav-slider").remove();
    }
    if (!hasPermission('blog_management')) {
        jQuery("#nav-blog").remove();
    }
    if (!hasPermission('file_management')) {
        jQuery("#nav-files").remove();
    }
    if (!hasPermission('invoice_management')) {
        jQuery("#nav-orders").remove();
        jQuery("#nav-order-mg").remove();
    }
    if (!hasPermission('product_management')) {
        jQuery("#nav-products").remove();
    }
    if (!hasPermission('user_management')) {
        jQuery("#nav-users").remove();
        jQuery("#nav-user-mg").remove();
    }
}

function logoutUser() {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to logout?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#808080",
        cancelButtonColor: "#d33",
        confirmButtonText: `
          <i class="fa fa-thumbs-up"></i> Yes Logout!
        `,
        cancelButtonText: `
          <i class="fa fa-thumbs-down"></i> No.
        `,

    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.clear();
            setCookie('token', null, 0);
            location.href = '/';
        }
    });
}