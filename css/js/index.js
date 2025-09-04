var productNameInput = document.getElementById("BookmarkName");
var productUrlInput = document.getElementById("webSiteUrl");
var productSearch = document.getElementById("productSearch");

var productContainer = [];
if(localStorage.getItem("product")!== null){
    productContainer = JSON.parse(localStorage.getItem("product"));
}
function addProduct() {
    if (validateFrom(productNameInput) && validateFrom(productUrlInput)) {
        var product = {
            bookMark: productNameInput.value,
            url: productUrlInput.value,
        };
        productContainer.push(product);
        display();
        localStorage.setItem("product", JSON.stringify(productContainer));
        console.log(productContainer);
        clear();
    }
}

function clear() {
    productNameInput.value = "";
    productUrlInput.value = "";
    productNameInput.classList.remove("is-valid");
    productUrlInput.classList.remove("is-valid");
}

function display(){
    var cartona = '';
    for (let i = 0; i< productContainer.length; i++) {
        cartona += ` <tr class="bg-white">
        <td class="py-3">${i+1}</td>
        <td>${productContainer[i].bookMark}</td>
        <td><button onclick="visiteProduct(${i})" class="btn1 btn-outline-warning "><i class="fa-solid fa-eye  me-2"></i>Visite</button></td>
        <td><button onclick="deleteProduct(${i})"  class="btn1 btn-outline-danger"><i class="fa-solid fa-trash me-2"></i>delete</button></td>

    </tr>`
        
    }
    document.getElementById("My-row").innerHTML = cartona;
}

function deleteProduct(index){
    productContainer.splice(index,1)
    display()
    localStorage.setItem("product", JSON.stringify(productContainer))
}

function visiteProduct(index){
    window.open(productContainer[index].url )
}

function searchProduct() {
    var term = productSearch.value;
    var cartona = "";
    for (var i = 0; i < productContainer.length; i++) {
        if (productContainer[i].bookMark.toLowerCase().includes(term.toLowerCase())) {
             cartona += ` 
                <tr class="bg-white">
                    <td class="py-3">${i + 1}</td>
                    <td>${productContainer[i].bookMark}</td>
                    <td>
                        <button onclick="visiteProduct(${i})" class="btn1 btn-outline-warning">
                            <i class="fa-solid fa-eye me-2"></i>Visite
                        </button>
                    </td>
                    <td>
                        <button onclick="deleteProduct(${i})" class="btn1 btn-outline-danger">
                            <i class="fa-solid fa-trash me-2"></i>Delete
                        </button>
                    </td>
                </tr>`;
        }
    }
    document.getElementById("My-row").innerHTML = cartona;
}


function validateFrom(ele){
    var regex = {
        BookmarkName: /^[A-Z][a-z]{3,8}$/,
        webSiteUrl:  /^(https?:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/,

        
    }
    if(regex[ele.id].test(ele.value)){
            console.log("match");
            ele.classList.remove('is-invalid')
             ele.classList.add('is-valid')
            return true;
            
        }
        else{
            console.log("no match");
            ele.classList.remove('is-valid')
            ele.classList.add('is-invalid')
        }
}

