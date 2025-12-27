var products = document.getElementById("products");

function GetProducts() {
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: "https://fakestoreapi.com/products",
    headers: {},
  };

  axios
    .request(config)
    .then((response) => {
      console.log(response.data);
      for (var i = 0; i < response.data.length; i++) {
        console.log(response.data[i]);
        products.innerHTML += `
       <div class ="col col-lg-3 col-md-3 col-sm-6 mt-4     ">
       <div class="card"  style="height:500px;" >
  <img src=${response.data[i]["image"]} class="card-img-top" alt="..." style="height:300px;width:100%">
  <div class="card-body">
    <h5 class="card-title">${response.data[i]["title"]}</h5>
    <p class="card-text" style="text-align:justify;height:200px;overflow:hidden">${response.data[i]["description"]}</p>
    <a href="#" class="btn btn-primary" style="background-color:black;margin:auto; display:block; width:fit-content ">${response.data[i]["price"]}</a>
  </div>
</div>

       </div>
        
        `;
      }
    })
    .catch((error) => {
      console.log(error);
    });
}

GetProducts();




// let config = {
//   method: 'get',
//   maxBodyLength: Infinity,
//   url: 'https://api.escuelajs.co/api/v1/products',
//   headers: { }
// };

// axios.request(config)
// .then((response) => {
//   console.log(JSON.stringify(response.data));
// })
// .catch((error) => {
//   console.log(error);
// });