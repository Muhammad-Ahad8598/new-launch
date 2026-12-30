// /* =========================================================
//    VELOX SINCE 2024 - EASY-TO-EDIT PRODUCT & OFFER CONFIG
//    ========================================================= */
// const PRODUCTS = {
//   "Velox Aero Watch": 3500,
//   "Velox Pulse Earbuds": 2800,
//   "Velox Urban Wallet": 1900,
// };

// const ADVANCE_PAYMENT = 300;
// const AUTO_SLIDE_INTERVAL = 3500; // 3.5 seconds

// /* =========================================================
//    INDEPENDENT IMAGE SLIDERS + MULTI-IMAGE UPLOAD
//    ========================================================= */
// const sliderStates = [];

// function buildDots(sliderEl, count, activeIndex) {
//   const dotsWrap = sliderEl.querySelector(".slider-dots");
//   dotsWrap.innerHTML = "";
//   for (let i = 0; i < count; i++) {
//     const dot = document.createElement("span");
//     dot.className = "slider-dot" + (i === activeIndex ? " active" : "");
//     dotsWrap.appendChild(dot);
//   }
// }

// function showSlide(state, newIndex) {
//   const slides = state.el.querySelectorAll(".slide");
//   if (!slides.length) return;

//   state.index = (newIndex + slides.length) % slides.length;
//   slides.forEach((img, idx) => {
//     img.classList.toggle("active", idx === state.index);
//   });

//   const dots = state.el.querySelectorAll(".slider-dot");
//   dots.forEach((dot, idx) => {
//     dot.classList.toggle("active", idx === state.index);
//   });
// }

// function startAutoSlide(state) {
//   if (state.timer) clearInterval(state.timer);
//   state.timer = setInterval(() => {
//     showSlide(state, state.index + 1);
//   }, AUTO_SLIDE_INTERVAL);
// }

// // Initialize all 3 product sliders independently
// document.querySelectorAll(".slider").forEach((sliderEl) => {
//   const slides = sliderEl.querySelectorAll(".slide");
//   const state = {
//     el: sliderEl,
//     index: 0,
//     timer: null,
//   };
//   sliderStates.push(state);

//   buildDots(sliderEl, slides.length, 0);
//   startAutoSlide(state);

//   sliderEl.querySelector(".prev").addEventListener("click", () => {
//     showSlide(state, state.index - 1);
//     startAutoSlide(state);
//   });

//   sliderEl.querySelector(".next").addEventListener("click", () => {
//     showSlide(state, state.index + 1);
//     startAutoSlide(state);
//   });
// });

// // Handle multiple image uploads per product card
// document.querySelectorAll(".image-upload-input").forEach((input) => {
//   input.addEventListener("change", (event) => {
//     const files = Array.from(event.target.files);
//     if (!files.length) return;

//     const sliderIndex = Number(input.dataset.slider);
//     const state = sliderStates[sliderIndex];
//     const track = state.el.querySelector(".slider-track");

//     track.innerHTML = "";
//     files.forEach((file, idx) => {
//       const img = document.createElement("img");
//       img.src = URL.createObjectURL(file);
//       img.alt = `Uploaded product image ${idx + 1}`;
//       img.className = "slide" + (idx === 0 ? " active" : "");
//       track.appendChild(img);
//     });

//     state.index = 0;
//     buildDots(state.el, files.length, 0);
//     startAutoSlide(state);
//   });
// });

// /* =========================================================
//    ORDER MODAL, DISCOUNT CALCULATION & VALIDATION
//    ========================================================= */
// const orderModal = document.getElementById("orderModal");
// const closeModalBtn = document.getElementById("closeModalBtn");
// const orderForm = document.getElementById("orderForm");
// const orderSuccess = document.getElementById("orderSuccess");
// const successText = document.getElementById("successText");
// const newOrderBtn = document.getElementById("newOrderBtn");
// const formError = document.getElementById("formError");

// const productSelect = document.getElementById("productSelect");
// const quantityInput = document.getElementById("quantity");

// const summaryOffer = document.getElementById("summaryOffer");
// const summarySubtotal = document.getElementById("summarySubtotal");
// const summaryDiscount = document.getElementById("summaryDiscount");
// const summaryTotal = document.getElementById("summaryTotal");
// const summaryRemaining = document.getElementById("summaryRemaining");

// function getOfferDetails(qty) {
//   if (qty >= 3) {
//     return { label: "Buy 3+ items – 20% OFF", rate: 0.2 };
//   }
//   if (qty === 2) {
//     return { label: "Buy 2 items – 15% OFF", rate: 0.15 };
//   }
//   return { label: "Buy 1 item – 10% OFF", rate: 0.1 };
// }

// function formatRs(amount) {
//   return "Rs. " + Math.round(amount).toLocaleString("en-PK");
// }

// function updateOrderSummary() {
//   const productName = productSelect.value;
//   const unitPrice = PRODUCTS[productName] || 0;
//   const qty = Math.max(1, parseInt(quantityInput.value, 10) || 1);

//   const offer = getOfferDetails(qty);
//   const subtotal = unitPrice * qty;
//   const discount = subtotal * offer.rate;
//   const total = subtotal - discount;
//   const remaining = Math.max(0, total - ADVANCE_PAYMENT);

//   summaryOffer.textContent = offer.label;
//   summarySubtotal.textContent = formatRs(subtotal);
//   summaryDiscount.textContent = "- " + formatRs(discount);
//   summaryTotal.textContent = formatRs(total);
//   summaryRemaining.textContent = formatRs(remaining);
// }

// function openOrderModal(selectedProduct) {
//   if (selectedProduct && PRODUCTS[selectedProduct]) {
//     productSelect.value = selectedProduct;
//   }
//   formError.hidden = true;
//   orderForm.hidden = false;
//   orderSuccess.hidden = true;
//   updateOrderSummary();
//   orderModal.hidden = false;
//   document.body.style.overflow = "hidden";
// }

// function closeOrderModal() {
//   orderModal.hidden = true;
//   document.body.style.overflow = "";
// }

// // Open modal from any "Order Now" or "ORDER HERE" button
// document.querySelectorAll(".open-order-btn").forEach((btn) => {
//   btn.addEventListener("click", () => {
//     openOrderModal(btn.dataset.product || "");
//   });
// });

// closeModalBtn.addEventListener("click", closeOrderModal);

// orderModal.addEventListener("click", (event) => {
//   if (event.target === orderModal) {
//     closeOrderModal();
//   }
// });

// document.addEventListener("keydown", (event) => {
//   if (event.key === "Escape" && !orderModal.hidden) {
//     closeOrderModal();
//   }
// });

// productSelect.addEventListener("change", updateOrderSummary);
// quantityInput.addEventListener("input", updateOrderSummary);

// // Handle order form validation & submission (frontend only)
// orderForm.addEventListener("submit", (event) => {
//   event.preventDefault();
//   formError.hidden = true;

//   const fullName = document.getElementById("fullName").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const address = document.getElementById("address").value.trim();
//   const city = document.getElementById("city").value.trim();
//   const qty = parseInt(quantityInput.value, 10);

//   if (!fullName || !phone || !address || !city) {
//     formError.textContent = "Please fill in all required customer and delivery fields.";
//     formError.hidden = false;
//     return;
//   }

//   if (isNaN(qty) || qty < 1) {
//     formError.textContent = "Please enter a valid quantity (at least 1).";
//     formError.hidden = false;
//     return;
//   }

//   const productName = productSelect.value;
//   const totalText = summaryTotal.textContent;

//   successText.textContent =
//     `Thank you, ${fullName}! Your request for ${qty} × ${productName} (${totalText}) for delivery to ${city} has been recorded locally.`;

//   // Note: You can later connect a backend API or WhatsApp order link right here.

//   orderForm.hidden = true;
//   orderSuccess.hidden = false;
// });

// newOrderBtn.addEventListener("click", () => {
//   orderForm.reset();
//   quantityInput.value = 1;
//   updateOrderSummary();
//   orderForm.hidden = false;
//   orderSuccess.hidden = true;
// });

// // Initialize summary on page load
// updateOrderSummary();










//  this is new code with order fullfillment and whatsapp integration




/* =========================================================
   VELOX SINCE 2024 - EASY-TO-EDIT PRODUCT & OFFER CONFIG
   ========================================================= */
const PRODUCTS = {
  "Cartier watch": { original: 3970, final: 2970 },
  "Rolex Datejust Silver Dial": { original: 8500, final: 5230 },
  "Universe Point": { original: 8500, final: 4820 },
};

const WHATSAPP_NUMBER = "923200298467"; // +923200198467 in wa.me format
const ADVANCE_PAYMENT = 300;
const AUTO_SLIDE_INTERVAL = 3500; // 3.5 seconds

/* =========================================================
   INDEPENDENT IMAGE SLIDERS + MULTI-IMAGE UPLOAD
   ========================================================= */
const sliderStates = [];

function buildDots(sliderEl, count, activeIndex) {
  const dotsWrap = sliderEl.querySelector(".slider-dots");
  if (!dotsWrap) return;
  dotsWrap.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "slider-dot" + (i === activeIndex ? " active" : "");
    dotsWrap.appendChild(dot);
  }
}

function showSlide(state, newIndex) {
  const slides = state.el.querySelectorAll(".slide");
  if (!slides.length) return;

  state.index = (newIndex + slides.length) % slides.length;
  slides.forEach((img, idx) => {
    img.classList.toggle("active", idx === state.index);
  });

  const dots = state.el.querySelectorAll(".slider-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === state.index);
  });
}

function startAutoSlide(state) {
  if (state.timer) clearInterval(state.timer);
  state.timer = setInterval(() => {
    showSlide(state, state.index + 1);
  }, AUTO_SLIDE_INTERVAL);
}

document.querySelectorAll(".slider").forEach((sliderEl) => {
  const slides = sliderEl.querySelectorAll(".slide");
  const state = {
    el: sliderEl,
    index: 0,
    timer: null,
  };
  sliderStates.push(state);

  buildDots(sliderEl, slides.length, 0);
  startAutoSlide(state);

  const prevBtn = sliderEl.querySelector(".prev");
  const nextBtn = sliderEl.querySelector(".next");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(state, state.index - 1);
      startAutoSlide(state);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(state, state.index + 1);
      startAutoSlide(state);
    });
  }
});

document.querySelectorAll(".image-upload-input").forEach((input) => {
  input.addEventListener("change", (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;

    const sliderIndex = Number(input.dataset.slider);
    const state = sliderStates[sliderIndex];
    if (!state) return;

    const track = state.el.querySelector(".slider-track");
    if (!track) return;

    track.innerHTML = "";
    files.forEach((file, idx) => {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      img.alt = `Uploaded product image ${idx + 1}`;
      img.className = "slide" + (idx === 0 ? " active" : "");
      track.appendChild(img);
    });

    state.index = 0;
    buildDots(state.el, files.length, 0);
    startAutoSlide(state);
  });
});

/* =========================================================
   ORDER MODAL, DISCOUNT CALCULATION & WHATSAPP SUBMISSION
   ========================================================= */
const orderModal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const orderForm = document.getElementById("orderForm");
const orderSuccess = document.getElementById("orderSuccess");
const successText = document.getElementById("successText");
const newOrderBtn = document.getElementById("newOrderBtn");
const formError = document.getElementById("formError");

const productSelect = document.getElementById("productSelect");
const quantityInput = document.getElementById("quantity");

const summaryOffer = document.getElementById("summaryOffer");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryDiscount = document.getElementById("summaryDiscount");
const summaryTotal = document.getElementById("summaryTotal");
const summaryRemaining = document.getElementById("summaryRemaining");

function getOfferDetails(qty) {
  if (qty >= 3) {
    return { label: "Buy 3+ items – 20% OFF", rate: 0.2 };
  }
  if (qty === 2) {
    return { label: "Buy 2 items – 15% OFF", rate: 0.15 };
  }
  return { label: "Buy 1 item – 10% OFF", rate: 0.1 };
}

function formatRs(amount) {
  return "Rs. " + Math.round(amount).toLocaleString("en-PK");
}

function syncProductSelectOptions() {
  if (!productSelect) return;
  const existing = new Set(Array.from(productSelect.options).map((o) => o.value));
  Object.entries(PRODUCTS).forEach(([name, price]) => {
    if (!existing.has(name)) {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = `${name} (${formatRs(price.final)})`;
      productSelect.appendChild(opt);
    }
  });
}

function updateOrderSummary() {
  if (!productSelect || !quantityInput) return;

  const productName = productSelect.value;
  const item = PRODUCTS[productName] || { original: 0, final: 0 };
  const qty = Math.max(1, parseInt(quantityInput.value, 10) || 1);

  const originalTotal = item.original * qty;
  const finalTotal = item.final * qty;
  const savings = Math.max(0, originalTotal - finalTotal);
  const remaining = Math.max(0, finalTotal - ADVANCE_PAYMENT);

  if (summaryOffer) summaryOffer.textContent = `Special Offer (${qty} × ${productName})`;
  if (summarySubtotal) summarySubtotal.textContent = formatRs(originalTotal);
  if (summaryDiscount) summaryDiscount.textContent = "- " + formatRs(savings);
  if (summaryTotal) summaryTotal.textContent = formatRs(finalTotal);
  if (summaryRemaining) summaryRemaining.textContent = formatRs(remaining);
}

function openOrderModal(selectedProduct) {
  if (!orderModal) {
    console.error("Order modal (#orderModal) not found in index.html.");
    return;
  }

  syncProductSelectOptions();
  if (selectedProduct && PRODUCTS[selectedProduct] && productSelect) {
    productSelect.value = selectedProduct;
  }

  if (formError) formError.hidden = true;
  if (orderForm) orderForm.hidden = false;
  if (orderSuccess) orderSuccess.hidden = true;

  updateOrderSummary();
  orderModal.hidden = false;
  orderModal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  if (!orderModal) return;
  orderModal.hidden = true;
  orderModal.style.display = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-order-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openOrderModal(btn.dataset.product || "");
  });
});

if (closeModalBtn) closeModalBtn.addEventListener("click", closeOrderModal);

if (orderModal) {
  orderModal.addEventListener("click", (event) => {
    if (event.target === orderModal) {
      closeOrderModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && orderModal && !orderModal.hidden) {
    closeOrderModal();
  }
});

if (productSelect) productSelect.addEventListener("change", updateOrderSummary);
if (quantityInput) quantityInput.addEventListener("input", updateOrderSummary);

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formError) formError.hidden = true;

    const fullName = document.getElementById("fullName")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const address = document.getElementById("address")?.value.trim() || "";
    const city = document.getElementById("city")?.value.trim() || "";
    const qty = parseInt(quantityInput?.value, 10);

    if (!fullName || !phone || !address || !city) {
      if (formError) {
        formError.textContent = "Please fill in all required customer and delivery fields.";
        formError.hidden = false;
      }
      return;
    }

    if (Number.isNaN(qty) || qty < 1) {
      if (formError) {
        formError.textContent = "Please enter a valid quantity (at least 1).";
        formError.hidden = false;
      }
      return;
    }

    const productName = productSelect ? productSelect.value : "";
    const offerText = summaryOffer ? summaryOffer.textContent : "";
    const subtotalText = summarySubtotal ? summarySubtotal.textContent : "";
    const discountText = summaryDiscount ? summaryDiscount.textContent : "";
    const totalText = summaryTotal ? summaryTotal.textContent : "";
    const remainingText = summaryRemaining ? summaryRemaining.textContent : "";

    const message = [
      "*New Velox Order*",
      `Name: ${fullName}`,
      `Phone: ${phone}`,
      `City: ${city}`,
      `Address: ${address}`,
      `Product: ${productName}`,
      `Quantity: ${qty}`,
      `Offer: ${offerText}`,
      `Subtotal: ${subtotalText}`,
      `Discount: ${discountText}`,
      `Total: ${totalText}`,
      `Advance Required: Rs. ${ADVANCE_PAYMENT}`,
      `Remaining Balance: ${remainingText}`,
    ].join("\n");

    // const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
       const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

    // if (successText) {
    //   successText.innerHTML =
    //     `Thank you, ${fullName}! Opening WhatsApp for <strong>${qty} × ${productName}</strong> (${totalText}). ` +
    //     `If WhatsApp did not open, <a href="${waUrl}" target="_blank" rel="noopener noreferrer">click here to send your order</a>.`;
    // }
    if (successText) {
      successText.innerHTML =
        `Thank you, ${fullName}! Your order summary for <strong>${qty} × ${productName}</strong> (${totalText}) is ready. ` +
        `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">Tap here to send on WhatsApp</a>.`;
    }

    orderForm.hidden = true;
    if (orderSuccess) orderSuccess.hidden = false;

    // window.open(waUrl, "_blank", "noopener,noreferrer");
    const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.assign(waUrl);
    }

  });
}

if (newOrderBtn && orderForm && orderSuccess) {
  newOrderBtn.addEventListener("click", () => {
    orderForm.reset();
    if (quantityInput) quantityInput.value = 1;
    updateOrderSummary();
    orderForm.hidden = false;
    orderSuccess.hidden = true;
  });
}

syncProductSelectOptions();
updateOrderSummary();