function showError(msg) {
    Swal.fire({
        text: msg,
        icon: "error"
    });
}

function showSuccess(msg, timer) {
    if (timer) {
        Swal.fire({
            icon: "success",
            text: msg,
            showConfirmButton: false,
            timer: timer
        });
        return;
    } else {
        Swal.fire({
            text: msg,
            icon: "success"
        });
    }
}


function getParameterByName(name, url = window.location.href) {
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

function formatDate(input) {
    const date = input.split('T');
    let formattedDate = date[0].replace(/-/g, '/');
    formattedDate += ` ${date[1].split('.')[0]}`;
    return formattedDate;
}