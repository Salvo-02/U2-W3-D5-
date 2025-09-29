const url = "https://striveschool-api.herokuapp.com/api/product/";
const key =
  " Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGQ3ZTk1NzVkNWRmMzAwMTVkOTFmNDYiLCJpYXQiOjE3NTg5ODA0MzksImV4cCI6MTc2MDE5MDAzOX0.RnUToTY05BDB4y36ycTAfNgxNxzB8n_k1LkgH5_Ub8A";
const loadProducts = () => {
  fetch(url, {
    headers: {
      Authorization: key,
    },
  })
    .then((resp) => {
      console.log(resp);
      return resp.json();
    })
    .then((products) => {
      console.log(products);
      products.forEach((product) => {
        const col = document.createElement("div");
        col.classList.add("col-12", "col-md-6", "col-lg-3");
        col.innerHTML += `<div class="col h-100">
                        <div class="card h-100" style="width: 18rem">
                            <img src="${product.imageUrl}" class="card-img-top h-100" alt="${product.name}" style="object-fit: contain;" />
                            <div class="card-body">
                                <h5 class="card-title fw-bold">${product.name}</h5>
                                <p class="card-text m-0">${product.description}</p>
                                <p class="card-text m-0">${product.brand}</p>
                                <p class="fw-medium">${product.price}</p>
                                
                                <a href="#" class="btn btn-success">Scopri di più</a>
                                <a href="backoffice.html?productId=${product._id}" class="btn btn-outline-warning">Modifica</a>
                            </div>
                        </div>
                    </div>`;
        document.getElementById("containerProducts").appendChild(col);
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

window.addEventListener("DOMContentLoaded", () => {
  loadProducts();
});
