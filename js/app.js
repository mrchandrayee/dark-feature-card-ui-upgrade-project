const premiumCard=document.querySelector(".premium-card");
const activate=()=>premiumCard.classList.add("is-active");
const deactivate=()=>premiumCard.classList.remove("is-active");
premiumCard.addEventListener("pointerenter",activate);
premiumCard.addEventListener("pointerleave",deactivate);
premiumCard.addEventListener("focus",activate);
premiumCard.addEventListener("blur",deactivate);
