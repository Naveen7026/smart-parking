const parkingLot = document.getElementById("parking-lot");

// Create 20 parking slots
for (let i = 1; i <= 20; i++) {
    let slot = document.createElement("div");
    slot.classList.add("slot");
    slot.innerText = i;

    // Randomly mark some slots as occupied
    if (Math.random() > 0.5) {
        slot.classList.add("occupied");
    }

    // Click to reserve/free slot
    slot.addEventListener("click", () => {
        slot.classList.toggle("occupied");
    });

    parkingLot.appendChild(slot);
}