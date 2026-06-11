// ==========================================
// 1. ALL-INCLUSIVE DATABASE: BOXES & INDIVIDUAL DESSERTS
// ==========================================
const products = [
    // --- SPECIALTY BOXES ---
    {
        id: "custom-treat-box",
        name: "Custom Treat Box",
        pricePerUnit: 35.00,
        desc: "A personalized mix of decorated treats tailored perfectly to match your party colors or special theme.<br><br><strong>✨ What's Included:</strong><br>• 2 Decorated Rice Krispies Treats<br>• 2 Chocolate Dipped Pretzels<br>• 2 Chocolate Covered Oreos<br>• 2 Color-Matched Cake Pops"
    },
    {
        id: "strawberry-box",
        name: "Chocolate Covered Strawberry Box",
        pricePerUnit: 25.00,
        desc: "Fresh, juicy strawberries dipped in premium milk chocolate and drizzled with custom accent colors.<br><br><strong>✨ What's Included:</strong><br>• 12 Hand-Dipped Strawberries<br>• Custom Colored Chocolate Drizzles<br>• Premium Bakery Window Box Packaging"
    },
    {
        id: "cupcake-assortment",
        name: "Gourmet Cupcake Assortment Box",
        pricePerUnit: 30.00,
        desc: "Fluffy, freshly baked cupcakes topped with signature buttercream swirls and custom sprinkle blends.<br><br><strong>✨ What's Included:</strong><br>• 6 Specialty Theme Cupcakes<br>• Custom Buttercream Frosting Designs<br>• Coordinating Luxury Sprinkles"
    },
    {
        id: "cookie-box",
        name: "Signature Cookie Box",
        pricePerUnit: 20.00,
        desc: "A delicious box loaded with fresh, soft-baked custom cookies baked fresh daily.<br><br><strong>✨ What's Included:</strong><br>• 6 Large Gourmet Cookies<br>• Soft-Baked Centers & Crispy Edges<br>• Individually Wrapped for Freshness"
    },
    // --- INDIVIDUAL TREATS ---
    {
        id: "cake-pops",
        name: "Gourmet Cake Pops",
        pricePerUnit: 2.50,
        desc: "Moist, delicious cake rolled into a treat, dipped in premium chocolate coatings, and served on a stick."
    },
    {
        id: "cupcakes",
        name: "Signature Cupcakes (Individual)",
        pricePerUnit: 3.00,
        desc: "Fluffy, freshly baked cupcakes piled high with beautiful swirls of sweet buttercream frosting."
    },
    {
        id: "cookies",
        name: "Soft-Baked Cookies (Individual)",
        pricePerUnit: 3.00,
        desc: "Delicious, fresh-baked cookies featuring a perfectly soft center and brittle edges."
    },
    {
        id: "dipped-oreos",
        name: "Chocolate Dipped Oreos",
        pricePerUnit: 1.50,
        desc: "Classic Oreo cookies fully submerged in rich chocolate and finished with elegant decorative drizzles."
    },
    {
        id: "dipped-pretzels",
        name: "Chocolate Dipped Pretzels",
        pricePerUnit: 1.50,
        desc: "The perfect sweet and salty twist! Crisp pretzel rods coated in premium chocolate."
    },
    {
        id: "dipped-rice-crispies",
        name: "Dipped Rice Krispies Treats",
        pricePerUnit: 1.50,
        desc: "Chewy, marshmallowy Rice Krispies treats dipped in chocolate and loaded with custom decorations."
    },
    {
        id: "dipped-strawberries",
        name: "Chocolate Covered Strawberries (By Item)",
        pricePerUnit: 1.50,
        desc: "Fresh, hand-picked juicy strawberries dipped in sweet premium chocolate and decorated beautifully."
    },
    {
        id: "mini-cakes",
        name: "Custom Mini Cakes",
        pricePerUnit: 7.00,
        desc: "Adorable, individually sized custom layer cakes designed perfectly for single-serving celebrations."
    }
];

let cart = [];

// Helper function to calculate exact pricing tiers based on quantity selections
function calculateItemCost(pricePerUnit, quantitySelection) {
    if (quantitySelection === "half-dozen") {
        return pricePerUnit * 6;
    } else if (quantitySelection === "full-dozen") {
        return pricePerUnit * 12;
    } else {
        return pricePerUnit * parseInt(quantitySelection, 10);
    }
}

// Helper function to convert the internal choice code into clean text for your order text
function getQuantityText(quantitySelection) {
    if (quantitySelection === "half-dozen") return "1/2 Dozen (6)";
    if (quantitySelection === "full-dozen") return "Full Dozen (12)";
    return `${quantitySelection} count`;
}

// ==========================================
// 2. RENDER PRODUCTS ON SCREEN WITH DESCRIPTIONS & QUANTITY SELECTORS
// ==========================================
function displayProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    products.forEach(item => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.style.border = "1px solid #eee";
        card.style.borderRadius = "12px";
        card.style.padding = "15px";
        card.style.marginBottom = "20px";
        card.style.backgroundColor = "#fff";
        
        card.innerHTML = `
            <h3 style="margin-top: 0; color: #333;">${item.name}</h3>
            <p class="menu-item-desc" style="font-size: 13px; color: #666; margin: 8px 0; line-height: 1.4;">${item.desc}</p>
            <p style="font-size: 12px; color: #999; margin: 4px 0;">Base Price: $${item.pricePerUnit.toFixed(2)} each</p>
            
            <div style="margin: 12px 0; display: flex; align-items: center; gap: 10px;">
                <label for="qty-${item.id}" style="font-size: 13px; font-weight: bold; color: #555;">Select Size:</label>
                <select id="qty-${item.id}" style="padding: 6px; border-radius: 6px; border: 1px solid #ccc; font-family: sans-serif; font-size: 13px;">
                    <option value="1">1 ($${(item.pricePerUnit * 1).toFixed(2)})</option>
                    <option value="2">2 ($${(item.pricePerUnit * 2).toFixed(2)})</option>
                    <option value="3">3 ($${(item.pricePerUnit * 3).toFixed(2)})</option>
                    <option value="4">4 ($${(item.pricePerUnit * 4).toFixed(2)})</option>
                    <option value="5">5 ($${(item.pricePerUnit * 5).toFixed(2)})</option>
                    <option value="half-dozen">1/2 Dozen ($${(item.pricePerUnit * 6).toFixed(2)})</option>
                    <option value="full-dozen">Full Dozen ($${(item.pricePerUnit * 12).toFixed(2)})</option>
                </select>
            </div>
            
            <button onclick="handleAddToCartClick('${item.id}')" style="width: 100%; background-color: #ff4d6d; color: white; border: none; padding: 10px; border-radius: 8px; font-weight: bold; cursor: pointer;">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

// Wrapper function to process user menu selections seamlessly
function handleAddToCartClick(id) {
    const qtySelector = document.getElementById(`qty-${id}`);
    if (!qtySelector) return;
    
    const selectedQty = qtySelector.value;
    addToCart(id, selectedQty);
}

// ==========================================
// 3. ADD TO CART FUNCTION & POP-UP TOAST
// ==========================================
function addToCart(id, qtyChoice) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const costForThisChoice = calculateItemCost(product.pricePerUnit, qtyChoice);
    
    // Treat matching packages/quantities of the same item together
    const existing = cart.find(item => item.id === id && item.qtyChoice === qtyChoice);
    if (existing) {
        existing.ordersCount += 1;
        existing.total = existing.ordersCount * costForThisChoice;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            qtyChoice: qtyChoice,
            pricePerPack: costForThisChoice,
            ordersCount: 1,
            total: costForThisChoice
        });
    }
    
    updateCart();

    // Elegant, non-breaking toast confirmation popup
    const toast = document.createElement("div");
    toast.className = "cart-toast";
    toast.innerText = `🧁 Added ${product.name} to cart!`;
    document.body.appendChild(toast);

    // Smooth fade out layout script
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, 1500);
}

// ==========================================
// 4. UPDATE CART DISPLAY AND PRICING TOTALS
// ==========================================
function updateCart() {
    const itemsContainer = document.getElementById("cartItems");
    if (!itemsContainer) return;
    
    itemsContainer.innerHTML = "";
    let grandTotal = 0;
    
    cart.forEach((item, index) => {
        grandTotal += item.total;
        
        const displayQtyLabel = getQuantityText(item.qtyChoice);
        const itemLineLabel = item.ordersCount > 1 ? `${displayQtyLabel} (x${item.ordersCount})` : displayQtyLabel;
        
        const row = document.createElement("div");
        row.className = "cart-item-row";
        row.style.margin = "12px 0";
        row.style.borderBottom = "1px dashed #eee";
        row.style.paddingBottom = "8px";
        row.innerHTML = `
            <div style="display: flex; justify-content: space-between; font-size: 14px; align-items: flex-start;">
                <div style="max-width: 70%;">
                    <strong style="display: block; color: #333;">${item.name}</strong>
                    <span style="font-size: 12px; color: #777;">Size: ${itemLineLabel}</span>
                </div>
                <span style="font-weight: bold; color: #333;">$${item.total.toFixed(2)}</span>
            </div>
            <button onclick="removeItem(${index})" style="background: none; border: none; color: #ff4d6d; font-size: 12px; cursor: pointer; padding: 4px 0; text-decoration: underline;">Remove</button>
        `;
        itemsContainer.appendChild(row);
    });
    
    const depositAmount = grandTotal * 0.50;
    const remainingAmount = grandTotal * 0.50;
    
    document.getElementById("orderTotal").innerText = `Total: $${grandTotal.toFixed(2)}`;
    document.getElementById("depositTotal").innerText = `50% Deposit Due Now: $${depositAmount.toFixed(2)}`;
    document.getElementById("remainingTotal").innerText = `Remaining Balance at Pickup: $${remainingAmount.toFixed(2)}`;
}

// ==========================================
// 5. REMOVE ITEM FROM CART BY SPECIFIC ARRAY INDEX
// ==========================================
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// ==========================================
// 6. TOGGLE DELIVERY FIELD VISIBILITY
// ==========================================
const orderTypeSelect = document.getElementById("orderType");
if (orderTypeSelect) {
    orderTypeSelect.addEventListener("change", function() {
        const deliveryFields = document.getElementById("deliveryFields");
        if (deliveryFields) {
            deliveryFields.style.display = this.value === "delivery" ? "flex" : "none";
        }
    });
}

// ==========================================
// 7. AUTOMATED CHECKOUT MECHANISM (WHATSAPP + CASHAPP)
// ==========================================
const checkoutBtn = document.getElementById("cashappButton");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {
        if (cart.length === 0) {
            alert("Cart is empty");
            return;
        }

        const customerName = document.getElementById("customerName")?.value || "Valued Customer";
        const customerPhone = document.getElementById("customerPhone")?.value || "Not provided";
        const orderType = document.getElementById("orderType")?.value || "Pickup";
        const customNotes = document.getElementById("customNotes")?.value || "None";
        const orderTotal = document.getElementById("orderTotal").innerText;

        // Construct pristine checkout data logs for text payload strings
        let message = `🧁 *New Sweeten The Deal Order* 🧁\n\n`;
        message += `👤 *Name:* ${customerName}\n`;
        message += `📞 *Phone:* ${customerPhone}\n`;
        message += `🚗 *Type:* ${orderType}\n\n`;
        message += `🛍️ *Order Items:*\n`;
        
        cart.forEach(item => {
            const sizeLabel = getQuantityText(item.qtyChoice);
            const amtLabel = item.ordersCount > 1 ? ` (Qty: ${item.ordersCount})` : "";
            message += `- ${item.name} [Size: ${sizeLabel}]${amtLabel} - $${item.total.toFixed(2)}\n`;
        });
        
        message += `\n🎨 *Custom Theme/Notes:* ${customNotes}\n`;
        message += `\n💰 *${orderTotal}*\n\n`;
        message += `Please click send to submit your order details, then pay your deposit via CashApp!`;

        const yourPhoneNumber = "14472750344"; 
        const whatsappUrl = `https://wa.me/${yourPhoneNumber}?text=${encodeURIComponent(message)}`;

        alert("Sending your order text! After sending, your browser will open CashApp for the deposit.");
        
        window.open(whatsappUrl, "_blank");
        
        setTimeout(() => {
            window.open("https://cash.app/$TommiGriffen", "_blank");
        }, 1500);
    });
}

// Initialize layout on page loading events
window.onload = displayProducts;
