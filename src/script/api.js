function getAPI(url, successCallback, rawResponse, errorCallback, sendToken) {
  let token = '';
  if (sendToken !== undefined && sendToken !== null && sendToken) {
    token = getCookie('token');
  }
  jQuery.ajax({
    url: url,
    type: 'GET',
    headers: {
      "Authorization": `Bearer ${token}`
    },
    success: function (response) {
      if (response.status === 'Success') {
        if (rawResponse) {
          successCallback(response);
        } else {
          successCallback(response.data);
        }
      } else if (response.status === 'Error') {
        if (response.message !== null) {
          showError(response.message);
        } else {
          showError("خطا در دریافت اطلاعات");
        }
      } else if (response.status === 'Redirect') {
        location.href = response.data;
      } else if (response.status === 'Forbidden') {
        showError("دسترسی ندارید");
      }

    },
    error: function (err) {
      errorCallback(err);
    }
  })
}

function postAPI(url, data, successCallback, rawResponse, errorCallback, sendToken) {
  let token = '';
  if (sendToken !== undefined && sendToken !== null && sendToken) {
    token = getCookie('token');
  }
  jQuery.ajax({
    url: url,
    type: 'POST',
    data: JSON.stringify(data),
    contentType: 'application/json',
    headers: {
      "Authorization": `Bearer ${token}`
    },
    success: function (response) {
      if (response.status === 'Success') {
        if (rawResponse) {
          successCallback(response);
        } else {
          successCallback(response.data);
        }
      } else if (response.status === 'Error') {
        if (response.message !== null) {
          showError(response.message);
        } else {
          showError("خطا در دریافت اطلاعات");
        }
      } else if (response.status === 'Redirect') {
        location.href = response.data;
      } else if (response.status === 'Forbidden') {
        showError("دسترسی ندارید");
      }

      if (typeof hideLoading !== 'undefined') {
        hideLoading();
      }

    },
    error: function (err) {
      if (typeof hideLoading !== 'undefined') {
        hideLoading();
      }
      errorCallback(err);
    }
  })
}


function deleteAPI(url, successCallback, rawResponse, errorCallback, sendToken) {
  let token = '';
  if (sendToken !== undefined && sendToken !== null && sendToken) {
    token = getCookie('token');
  }
  jQuery.ajax({
    url: url,
    type: 'DELETE',
    headers: {
      "Authorization": `Bearer ${token}`
    },
    success: function (response) {
      if (response.status === 'Success') {
        if (rawResponse) {
          successCallback(response);
        } else {
          successCallback(response.data);
        }
      } else if (response.status === 'Error') {
        if (response.message !== null) {
          showError(response.message);
        } else {
          showError("خطا در دریافت اطلاعات");
        }
      } else if (response.status === 'Redirect') {
        location.href = response.data;
      } else if (response.status === 'Forbidden') {
        showError("دسترسی ندارید");
      }

    },
    error: function (err) {
      errorCallback(err);
    }
  })
}


function putAPI(url, data, successCallback, rawResponse, errorCallback, sendToken) {
  let token = '';
  if (sendToken !== undefined && sendToken !== null && sendToken) {
    token = getCookie('token');
  }
  jQuery.ajax({
    url: url,
    type: 'PUT',
    data: JSON.stringify(data),
    contentType: 'application/json',
    headers: {
      "Authorization": `Bearer ${token}`
    },
    success: function (response) {
      if (response.status === 'Success') {
        if (rawResponse) {
          successCallback(response);
        } else {
          successCallback(response.data);
        }
      } else if (response.status === 'Error') {
        if (response.message !== null) {
          showError(response.message);
        } else {
          showError("خطا در دریافت اطلاعات");
        }
      } else if (response.status === 'Redirect') {
        location.href = response.data;
      } else if (response.status === 'Forbidden') {
        showError("دسترسی ندارید");
      }

      if (typeof hideLoading !== 'undefined') {
        hideLoading();
      }

    },
    error: function (err) {
      if (typeof hideLoading !== 'undefined') {
        hideLoading();
      }
      errorCallback(err);
    }
  })
}