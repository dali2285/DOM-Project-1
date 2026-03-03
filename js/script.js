//Adjust the quantity of each item through  “+” and “-” buttons. //ES5 LET AND CONST
var plusButtons = document.querySelectorAll('.fa-plus-circle');
var minusButtons = document.querySelectorAll('.fa-minus-circle');
var quantityInputs = document.querySelectorAll('.quantity');
plusButtons.forEach(function(button, index) {
    button.addEventListener('click', function() {
        var quantity = parseInt(quantityInputs[index].textContent);
        quantityInputs[index].textContent = quantity + 1;
        calculateTotal(); // Recalculate total price when quantity changes
    });
});
minusButtons.forEach(function(button, index) {
    button.addEventListener('click', function() {
        var quantity = parseInt(quantityInputs[index].textContent);
        if (quantity > 0) {
            quantityInputs[index].textContent = quantity - 1;
            calculateTotal(); // Recalculate total price when quantity changes
        }
    });
});
//Delete items from the cart.  //ES5 LET AND CONST
var deleteButtons = document.querySelectorAll('.fa-trash-alt');
deleteButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        console.log('Delete button clicked');
        var cartItem = button.closest('.cart-item');
        cartItem.remove();
        calculateTotal(); // Recalculate total price when item is deleted
    });
});
//Like items through a clickable heart-shaped button that will change color accordingly. //ES5 LET AND CONST
var likeButtons = document.querySelectorAll('.fa-heart');
likeButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        button.classList.toggle('liked');
    });
});


 //function to Calculate the total price of the items in the cart
function calculateTotal() {
    var cartItems = document.querySelectorAll('.cart-item');
    var total = 0;
    cartItems.forEach(function(item) {
        var price = parseFloat(item.querySelector('.unit-price').textContent.replace(' $', ''));
        var quantity = parseInt(item.querySelector('.quantity').textContent);
        total += price * quantity;
    });
    document.querySelector('.total').textContent = '$' + total.toFixed(2);
    console.log('Total price calculated: $' + total.toFixed(2));
}

calculateTotal();