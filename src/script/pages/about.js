function loadAboutData(){
    getAPI(baseUrl + "content/about", function (data) {
        $("#about-description").html(data.valueContent);
    });
}

$(document).ready(function () {
    loadAboutData();
});