/* ==========================================================================
   AWARABOOK - Interactive Scripts (Bootstrap 5 + Custom Booking Helpers)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFilterGroups();
  initBookingForms();
  initBudgetCalculator();
  prefillBookingFromQuery();
});

/**
 * Handles category filtering on Fleet and Packages pages.
 */
function initFilterGroups() {
  const filterButtons = document.querySelectorAll("[data-filter-target]");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.getAttribute("data-filter-group") || "default";
      const filterValue = btn.getAttribute("data-filter-target");

      document
        .querySelectorAll(`[data-filter-group="${group}"]`)
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const items = document.querySelectorAll(`[data-item-group="${group}"]`);
      items.forEach((item) => {
        const categories = (item.getAttribute("data-category") || "").split(" ");
        if (filterValue === "all" || categories.includes(filterValue)) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });
}

/**
 * Handles Hero Quick Quote and Contact Page Booking forms.
 * Builds a customized WhatsApp message for +91 7840871273 and displays confirmation.
 */
function initBookingForms() {
  const forms = document.querySelectorAll(".ab-booking-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "Traveller").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const pickup = (data.get("pickup") || "Delhi").toString().trim();
      const destination = (data.get("destination") || "Manali").toString().trim();
      const vehicle = (data.get("vehicle") || "Maruti Suzuki Ertiga").toString().trim();
      const budget = (data.get("budget") || "Flexible").toString().trim();
      const date = (data.get("date") || "Flexible").toString().trim();
      const passengers = (data.get("passengers") || "4").toString().trim();
      const notes = (data.get("notes") || "").toString().trim();

      const lines = [
        "Namaste Awarabook Team!",
        `Name: ${name}`,
        phone ? `Phone: ${phone}` : null,
        `Pickup: ${pickup}`,
        `Destination: ${destination}`,
        `Preferred Vehicle: ${vehicle}`,
        `Travel Date: ${date}`,
        `Passengers: ${passengers}`,
        `Expected Budget: Rs. ${budget}`,
        notes ? `Custom Notes: ${notes}` : null,
      ].filter(Boolean);

      const waUrl = `https://wa.me/917840871273?text=${encodeURIComponent(lines.join("\n"))}`;

      const alertBox = form.querySelector(".ab-form-feedback");
      if (alertBox) {
        alertBox.classList.remove("d-none");
        const waLink = alertBox.querySelector(".ab-wa-continue");
        if (waLink) {
          waLink.setAttribute("href", waUrl);
        }
      } else {
        window.open(waUrl, "_blank", "noopener");
      }
    });
  });
}

/**
 * Interactive "Your Budget, Your Package!" estimator on packages.html
 */
function initBudgetCalculator() {
  const calcForm = document.getElementById("budgetPlannerForm");
  if (!calcForm) return;

  const updateEstimate = () => {
    const vehicleRate = Number(document.getElementById("calcVehicle")?.value || 16);
    const days = Math.max(1, Number(document.getElementById("calcDays")?.value || 3));
    const distance = Math.max(100, Number(document.getElementById("calcDistance")?.value || 650));
    const expectedBudget = Number(document.getElementById("calcExpectedBudget")?.value || 0);

    // Indian commercial cab standard: min ~250 km/day or actual total distance
    const billableKm = Math.max(distance, days * 250);
    const baseFare = billableKm * vehicleRate;
    const driverAllowance = days * 400;
    const estimatedTotal = baseFare + driverAllowance;

    const estimateEl = document.getElementById("estimatedPriceDisplay");
    const statusEl = document.getElementById("budgetStatusDisplay");
    const bookBtn = document.getElementById("calcBookBtn");

    if (estimateEl) {
      estimateEl.textContent = `₹${estimatedTotal.toLocaleString("en-IN")}`;
    }

    if (statusEl) {
      if (!expectedBudget) {
        statusEl.textContent = "Enter your expected budget to check negotiation flexibility.";
        statusEl.className = "small fw-semibold text-muted mt-2";
      } else if (expectedBudget >= estimatedTotal * 0.85) {
        statusEl.textContent = "Great match! Your budget fits comfortably — ready to lock your ride.";
        statusEl.className = "small fw-semibold text-success mt-2";
      } else {
        statusEl.textContent = "Slightly tight, let's discuss & negotiate the best custom route for you!";
        statusEl.className = "small fw-semibold text-ab-orange mt-2";
      }
    }

    if (bookBtn) {
      const selectedOption = document.getElementById("calcVehicle")?.selectedOptions[0];
      const vehicleName = selectedOption ? selectedOption.getAttribute("data-name") : "Maruti Suzuki Ertiga";
      const dest = document.getElementById("calcDestination")?.value || "Manali";
      const budgetParam = expectedBudget || estimatedTotal;
      bookBtn.href = `contact.html?vehicle=${encodeURIComponent(vehicleName)}&destination=${encodeURIComponent(dest)}&budget=${encodeURIComponent(budgetParam)}#bookingFormSection`;
    }
  };

  calcForm.addEventListener("input", updateEstimate);
  calcForm.addEventListener("change", updateEstimate);
  updateEstimate();
}

/**
 * Reads ?vehicle=, ?destination=, ?budget= query params on contact.html
 */
function prefillBookingFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const vehicle = params.get("vehicle");
  const destination = params.get("destination");
  const budget = params.get("budget");

  const vehicleSelect = document.getElementById("bookingVehicle");
  const destInput = document.getElementById("bookingDestination");
  const budgetInput = document.getElementById("bookingBudget");

  if (vehicle && vehicleSelect) {
    const match = Array.from(vehicleSelect.options).find(
      (opt) => opt.value.toLowerCase() === vehicle.toLowerCase()
    );
    if (match) vehicleSelect.value = match.value;
  }
  if (destination && destInput) {
    destInput.value = destination;
  }
  if (budget && budgetInput) {
    budgetInput.value = budget;
  }
}
