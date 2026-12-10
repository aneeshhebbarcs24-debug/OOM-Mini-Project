// Simple shared data store in localStorage for the 5-page prototype
const STORAGE_KEY = "fpsbs_demo_state_v1";

const DEFAULT_DATA = {
  currentUser: {
    role: "FARMER",
    userId: "USR-101",
    farmerId: "FRM-1042",
    name: "Ramesh Patil",
    contactNo: "9876543210",
    email: "ramesh.patil@example.com",
    address: "Village Shirur, Taluka Shirur, Pune"
  },
  centres: [
    {
      centreId: "CTR-01",
      centreName: "Shirur Krishi Upaj Mandi",
      district: "Pune",
      state: "Maharashtra",
      pincode: "412210"
    },
    {
      centreId: "CTR-02",
      centreName: "Baramati Procurement Centre",
      district: "Pune",
      state: "Maharashtra",
      pincode: "413102"
    },
    {
      centreId: "CTR-03",
      centreName: "Nashik Agro Procurement Hub",
      district: "Nashik",
      state: "Maharashtra",
      pincode: "422001"
    },
    {
      centreId: "CTR-04",
      centreName: "Karnal Grain Mandi",
      district: "Karnal",
      state: "Haryana",
      pincode: "132001"
    }
  ],
  cropTypes: [
    { cropTypeId: "CT-01", typeName: "Cereals" },
    { cropTypeId: "CT-02", typeName: "Pulses" },
    { cropTypeId: "CT-03", typeName: "Oilseeds" }
  ],
  crops: [
    { cropId: "CRP-01", cropTypeId: "CT-01", cropName: "Wheat", ratePerQuintal: 2275 },
    { cropId: "CRP-02", cropTypeId: "CT-01", cropName: "Paddy (Common)", ratePerQuintal: 2300 },
    { cropId: "CRP-03", cropTypeId: "CT-02", cropName: "Chana (Gram)", ratePerQuintal: 5440 },
    { cropId: "CRP-04", cropTypeId: "CT-02", cropName: "Tur (Arhar)", ratePerQuintal: 7550 },
    { cropId: "CRP-05", cropTypeId: "CT-03", cropName: "Soybean", ratePerQuintal: 4892 },
    { cropId: "CRP-06", cropTypeId: "CT-03", cropName: "Mustard", ratePerQuintal: 5650 }
  ],
  slots: [
    {
      slotId: "SLT-201",
      centreId: "CTR-01",
      date: "2026-12-12",
      startTime: "09:00",
      endTime: "12:00",
      capacity: 50,
      bookedQty: 18,
      status: "AVAILABLE"
    },
    {
      slotId: "SLT-202",
      centreId: "CTR-01",
      date: "2026-12-12",
      startTime: "14:00",
      endTime: "17:00",
      capacity: 40,
      bookedQty: 40,
      status: "BLOCKED"
    },
    {
      slotId: "SLT-203",
      centreId: "CTR-01",
      date: "2026-12-13",
      startTime: "09:00",
      endTime: "12:00",
      capacity: 60,
      bookedQty: 10,
      status: "AVAILABLE"
    },
    {
      slotId: "SLT-204",
      centreId: "CTR-02",
      date: "2026-12-12",
      startTime: "10:00",
      endTime: "13:00",
      capacity: 45,
      bookedQty: 15,
      status: "AVAILABLE"
    },
    {
      slotId: "SLT-205",
      centreId: "CTR-03",
      date: "2026-12-13",
      startTime: "09:30",
      endTime: "12:30",
      capacity: 55,
      bookedQty: 20,
      status: "AVAILABLE"
    },
    {
      slotId: "SLT-206",
      centreId: "CTR-04",
      date: "2026-12-14",
      startTime: "08:30",
      endTime: "11:30",
      capacity: 80,
      bookedQty: 25,
      status: "AVAILABLE"
    }
  ],
  bookings: [
    {
      bookingId: "BKG-5001",
      farmerId: "FRM-1042",
      farmerName: "Ramesh Patil",
      centreId: "CTR-01",
      slotId: "SLT-201",
      cropId: "CRP-01",
      bookingDate: "2026-12-10",
      quantity: 18,
      estimatedAmount: 40950,
      status: "CONFIRMED",
      payment: {
        paymentId: "PAY-8001",
        amount: 40950,
        paymentDate: "2026-12-10",
        method: "UPI",
        status: "SUCCESSFUL"
      },
      procurement: {
        recordId: null,
        receivedQuantity: null,
        rate: null,
        totalAmount: null,
        status: "PENDING"
      }
    },
    {
      bookingId: "BKG-4982",
      farmerId: "FRM-1042",
      farmerName: "Ramesh Patil",
      centreId: "CTR-02",
      slotId: "SLT-204",
      cropId: "CRP-05",
      bookingDate: "2026-12-06",
      quantity: 12,
      estimatedAmount: 58704,
      status: "CONFIRMED",
      payment: {
        paymentId: "PAY-7940",
        amount: 58704,
        paymentDate: "2026-12-06",
        method: "NET_BANKING",
        status: "SUCCESSFUL"
      },
      procurement: {
        recordId: "PRC-3011",
        receivedQuantity: 11.8,
        rate: 4892,
        totalAmount: 57725.6,
        status: "COMPLETED"
      }
    }
  ],
  notifications: [
    {
      notificationId: "NTF-101",
      type: "BOOKING_CONFIRMATION",
      message: "Booking BKG-5001 confirmed for Shirur Krishi Upaj Mandi on 2026-12-12 (09:00 - 12:00).",
      isRead: false,
      createdAt: "2026-12-10 09:15"
    },
    {
      notificationId: "NTF-100",
      type: "PROCUREMENT_UPDATE",
      message: "Procurement completed for Booking BKG-4982. Receipt PRC-3011 is available.",
      isRead: true,
      createdAt: "2026-12-07 16:40"
    }
  ],
  selectedSlotId: "SLT-201"
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota errors
  }
}

function resetDemoState() {
  const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveState(fresh);
  return fresh;
}

function formatCurrency(num) {
  if (num === null || num === undefined || isNaN(num)) return "-";
  return "₹" + Number(num).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function statusClass(status) {
  const s = String(status || "").toLowerCase();
  return "status status-" + s;
}

function getCentre(state, centreId) {
  return state.centres.find((c) => c.centreId === centreId) || null;
}

function getSlot(state, slotId) {
  return state.slots.find((s) => s.slotId === slotId) || null;
}

function getCrop(state, cropId) {
  return state.crops.find((c) => c.cropId === cropId) || null;
}

function renderTopbar(activePage) {
  const state = loadState();
  const user = state.currentUser;
  const navItems = [
    { id: "centres", href: "centres.html", label: "Centres & Slots" },
    { id: "booking", href: "booking.html", label: "Book Slot" },
    { id: "my-bookings", href: "my-bookings.html", label: "My Bookings" },
    { id: "staff-admin", href: "staff-admin.html", label: "Staff / Admin" }
  ];

  const unreadCount = state.notifications.filter((n) => !n.isRead).length;

  const navHtml = navItems
    .map((item) => {
      const cls = item.id === activePage ? "active" : "";
      const extra =
        item.id === "my-bookings" && unreadCount > 0
          ? ` (${unreadCount})`
          : "";
      return `<a href="${item.href}" class="${cls}">${item.label}${extra}</a>`;
    })
    .join("");

  const userLabel = user
    ? `${user.name} (${user.role === "FARMER" ? user.farmerId : user.role})`
    : "Guest";

  const el = document.getElementById("topbar");
  if (!el) return;
  el.innerHTML = `
    <div class="topbar-inner">
      <a href="centres.html" class="brand">
        Farmer Procurement Slot Booking
        <span class="brand-sub">Agricultural Procurement &amp; Slot Portal</span>
      </a>
      <nav class="nav-links">${navHtml}</nav>
      <div class="user-bar">
        <span>${userLabel}</span>
        <select class="lang-select" aria-label="Language">
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
          <option value="mr">मराठी</option>
        </select>
        <a href="index.html" class="btn btn-secondary btn-sm">Switch / Logout</a>
      </div>
    </div>
  `;
}
