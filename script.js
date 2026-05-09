//كود  الازرار و العربه 
document.addEventListener('DOMContentLoaded', () => {
    const buyButtons = document.querySelectorAll('.btn-outline');
    const cartCountElement = document.querySelector('.cart-count');
    const clearBtn = document.getElementById('clear-cart');
    let count = parseInt(localStorage.getItem('cartCount')) || 0;
    updateUI();
    //clearBtn 
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            count = 0;
            updateUI();
            console.log("Cart cleared!");
        });
    }
    // buyButtons

    buyButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            count++;
            updateUI();

            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Added!';
            button.style.background = "linear-gradient(135deg, #6B7556, #b3d8ac)";
            button.style.pointerEvents = "none";

            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.background = "";
                button.style.pointerEvents = "auto";
            }, 1500);
        });
    });


    function updateUI() {
        localStorage.setItem('cartCount', count);
        if (cartCountElement) {
            cartCountElement.innerText = count;
            cartCountElement.style.transform = "scale(0.5)";
            setTimeout(() => {
                cartCountElement.style.transform = "scale(1)";
            }, 200);
        }
    }
    
// search function
    const searchForm = document.querySelector(".search-box");
const searchInput = searchForm ? searchForm.querySelector("input") : null;

if (searchForm && searchInput) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const searchValue = searchInput.value.toLowerCase().trim();

            if (searchValue === "") return;
            window.location.href = `products.html?search=${encodeURIComponent(searchValue)}`;
        });
    }
});