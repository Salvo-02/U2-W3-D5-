// VARIABILI

const key =
  " Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGQ3ZTk1NzVkNWRmMzAwMTVkOTFmNDYiLCJpYXQiOjE3NTg5ODA0MzksImV4cCI6MTc2MDE5MDAzOX0.RnUToTY05BDB4y36ycTAfNgxNxzB8n_k1LkgH5_Ub8A";
const inputName = document.getElementById("name");
const inputDescription = document.getElementById("description");
const inputBrand = document.getElementById("brand");
const inputImg = document.getElementById("img");
const inputPrice = document.getElementById("price");
const btnAdd = document.getElementById("add");
const btnReset = document.getElementById("reset");
const form = document.getElementById("formProduct");

const appId = new URLSearchParams(window.location.search).get("productId");
const URL = appId ? "https://striveschool-api.herokuapp.com/api/product/" + appId : "https://striveschool-api.herokuapp.com/api/product/";
const method = appId ? "PUT" : "POST";

// funzioni
const resetForm = () => {
  inputName.value = "";
  inputDescription.value = "";
  inputBrand.value = "";
  inputImg.value = "";
  inputPrice.value = "";
};
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const newProduct = {
    name: inputName.value,
    description: inputDescription.value,
    brand: inputBrand.value,
    imageUrl: inputImg.value,
    price: inputPrice.value,
  };

  fetch(URL, {
    method,
    body: JSON.stringify(newProduct),
    headers: {
      Authorization: key,
      "Content-Type": "application/json",
    },
  })
    .then((resp) => {
      console.log(resp);
      return resp.json();
    })
    .then((product) => {
      resetForm();
    })
    .catch((err) => {
      console.log(err);
    });
});

btnReset.addEventListener("click", () => {
  if (appId) {
    const confirmDelete = confirm("Sei sicuro di voler eliminare questo prodotto?");
    if (confirmDelete) {
      fetch(URL, {
        method: "DELETE",
        headers: {
          Authorization: key,
        },
      })
        .then((resp) => {
          if (resp.ok) {
            alert("Prodotto eliminato con successo ");
            window.location.href = "index.html";
          } else {
            throw new Error("Il prodotto non è stato eliminato");
          }
        })
        .catch((err) => {
          console.error(err);
        });
    }
  } else {
    resetForm();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  if (appId) {
    btnAdd.innerText = "Modified";
    btnReset.innerText = "Delete";

    fetch(URL, {
      headers: {
        Authorization: key,
      },
    })
      .then((resp) => resp.json())
      .then((addObj) => {
        console.log(addObj);
        const { name, description, brand, imageUrl, price } = addObj;
        inputName.value = name;
        inputDescription.value = description;
        inputBrand.value = brand;
        inputImg.value = imageUrl;
        inputPrice.value = price;
      })

      .catch((err) => {
        console.log(err);
      });
  }
});
