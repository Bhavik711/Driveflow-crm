export const INITIAL_LEADS = [
  {
    id: "lead-1",
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@gmail.com",
    city: "New Delhi",
    interestedCar: "Hyundai Creta",
    budget: "₹18,50,000",
    buyingTimeline: "Within 2 weeks",
    source: "Google Ads",
    assignedSalesperson: "Vikram Malhotra",
    status: "New",
    priority: "High",
    lastContacted: "2026-05-21 10:15 AM",
    aiScore: 88,
    noFollowUpDays: 0,
    notes: [
      { id: "note-1-1", text: "Enquired about the SX(O) Petrol CVT variant. Prefers Abyss Black color.", author: "System", timestamp: "2026-05-21 10:15 AM" }
    ],
    timeline: [
      { id: "t-1-1", type: "system", title: "Lead Created", detail: "Lead imported via Google Ads form", timestamp: "2026-05-21 10:15 AM" }
    ]
  },
  {
    id: "lead-2",
    name: "Priya Verma",
    phone: "+91 99887 76655",
    email: "priya.verma@outlook.com",
    city: "Mumbai",
    interestedCar: "Kia Seltos",
    budget: "₹19,00,000",
    buyingTimeline: "Within 1 month",
    source: "Instagram Campaign",
    assignedSalesperson: "Anjali Sen",
    status: "Contacted",
    priority: "Medium",
    lastContacted: "2026-05-20 04:30 PM",
    aiScore: 65,
    noFollowUpDays: 2,
    notes: [
      { id: "note-2-1", text: "Had a brief call. She is considering Kia Seltos GTX+ and Hyundai Creta. Sent product brochure on WhatsApp.", author: "Anjali Sen", timestamp: "2026-05-20 04:45 PM" }
    ],
    timeline: [
      { id: "t-2-1", type: "call", title: "Outbound Call", detail: "Talked for 4m 12s. Sent price list.", timestamp: "2026-05-20 04:30 PM" },
      { id: "t-2-2", type: "message", title: "WhatsApp Sent", detail: "Sent e-brochure and finance schemes.", timestamp: "2026-05-20 04:40 PM" }
    ]
  },
  {
    id: "lead-3",
    name: "Amit Patel",
    phone: "+91 91234 56789",
    email: "amit.patel@yahoo.com",
    city: "Ahmedabad",
    interestedCar: "Mahindra XUV700",
    budget: "₹24,50,000",
    buyingTimeline: "Immediate",
    source: "Direct Walk-in",
    assignedSalesperson: "Rohan Das",
    status: "Interested",
    priority: "High",
    lastContacted: "2026-05-21 12:00 PM",
    aiScore: 94,
    noFollowUpDays: 0,
    notes: [
      { id: "note-3-1", text: "Visited showroom. Highly interested in AX7 Luxury Pack AWD Diesel. Took a test drive. Negotiating on insurance premium.", author: "Rohan Das", timestamp: "2026-05-21 12:30 PM" }
    ],
    timeline: [
      { id: "t-3-1", type: "meeting", title: "Showroom Walk-in", detail: "Customer visited showroom with family.", timestamp: "2026-05-21 11:15 AM" },
      { id: "t-3-2", type: "test-drive", title: "Test Drive Booked & Completed", detail: "Drove XUV700 AX7 AWD. Satisfied with suspension and ADAS features.", timestamp: "2026-05-21 12:00 PM" }
    ]
  },
  {
    id: "lead-4",
    name: "Neha Joshi",
    phone: "+91 88877 66554",
    email: "neha.joshi@gmail.com",
    city: "Pune",
    interestedCar: "Tata Harrier",
    budget: "₹22,00,000",
    buyingTimeline: "Next 2 months",
    source: "Facebook Page",
    assignedSalesperson: "Anjali Sen",
    status: "Follow-up Pending",
    priority: "Low",
    lastContacted: "2026-05-18 02:15 PM",
    aiScore: 42,
    noFollowUpDays: 4, // >3 days alert
    notes: [
      { id: "note-4-1", text: "Sent quotation for Tata Harrier Fearless+ Automatic. Customer says she is traveling and will revert.", author: "Anjali Sen", timestamp: "2026-05-18 02:30 PM" }
    ],
    timeline: [
      { id: "t-4-1", type: "call", title: "Outbound Call", detail: "Called to discuss finance. She requested follow-up next week.", timestamp: "2026-05-18 02:15 PM" }
    ]
  },
  {
    id: "lead-5",
    name: "Karan Johar",
    phone: "+91 97777 88888",
    email: "karan.j@dharmaprod.com",
    city: "Mumbai",
    interestedCar: "Hyundai Creta",
    budget: "₹20,00,000",
    buyingTimeline: "Immediate",
    source: "Google Ads",
    assignedSalesperson: "Vikram Malhotra",
    status: "Converted",
    priority: "High",
    lastContacted: "2026-05-21 06:00 PM",
    aiScore: 99,
    noFollowUpDays: 0,
    notes: [
      { id: "note-5-1", text: "Deal finalized! Down payment of ₹5,00,000 received. Delivery scheduled for next Tuesday.", author: "Vikram Malhotra", timestamp: "2026-05-21 06:10 PM" }
    ],
    timeline: [
      { id: "t-5-1", type: "meeting", title: "Booking Finalized", detail: "Signed booking form and received advance payment receipt.", timestamp: "2026-05-21 06:00 PM" }
    ]
  },
  {
    id: "lead-6",
    name: "Sanjay Singhania",
    phone: "+91 95555 44444",
    email: "sanjay@airvoice.com",
    city: "Bengaluru",
    interestedCar: "Tata Safari",
    budget: "₹26,00,000",
    buyingTimeline: "Within 1 week",
    source: "Referral",
    assignedSalesperson: "Rohan Das",
    status: "Interested",
    priority: "High",
    lastContacted: "2026-05-21 09:30 AM",
    aiScore: 92,
    noFollowUpDays: 0,
    notes: [
      { id: "note-6-1", text: "Referral from existing customer. Wants Tata Safari Accomplished+ Dark Edition 6-Seater. Eager for immediate allotment.", author: "Rohan Das", timestamp: "2026-05-21 09:45 AM" }
    ],
    timeline: [
      { id: "t-6-1", type: "call", title: "Referral Call", detail: "Initial alignment. Explained Dark Edition delivery timeline (approx 10 days).", timestamp: "2026-05-21 09:30 AM" }
    ]
  },
  {
    id: "lead-7",
    name: "Rohan Mehra",
    phone: "+91 93333 22222",
    email: "rohan.mehra@gmail.com",
    city: "Chennai",
    interestedCar: "Kia Seltos",
    budget: "₹16,00,000",
    buyingTimeline: "Within 3 months",
    source: "Instagram Campaign",
    assignedSalesperson: "Anjali Sen",
    status: "Lost",
    priority: "Low",
    lastContacted: "2026-05-15 11:00 AM",
    aiScore: 15,
    noFollowUpDays: 7,
    notes: [
      { id: "note-7-1", text: "Purchased a Hyundai Creta from a competitor due to a faster delivery promise. Lead closed as Lost.", author: "Anjali Sen", timestamp: "2026-05-15 11:15 AM" }
    ],
    timeline: [
      { id: "t-7-1", type: "call", title: "Outbound Call", detail: "Followed up. Customer bought competitor's car.", timestamp: "2026-05-15 11:00 AM" }
    ]
  },
  {
    id: "lead-8",
    name: "Deepika Padukone",
    phone: "+91 91111 22222",
    email: "deepika@ka.productions",
    city: "Bengaluru",
    interestedCar: "Mahindra XUV700",
    budget: "₹28,00,000",
    buyingTimeline: "Immediate",
    source: "Direct Walk-in",
    assignedSalesperson: "Vikram Malhotra",
    status: "Contacted",
    priority: "High",
    lastContacted: "2026-05-21 03:00 PM",
    aiScore: 85,
    noFollowUpDays: 0,
    notes: [
      { id: "note-8-1", text: "Requested test drive of XUV700 AX7 Luxury Pack Automatic Petrol at her office tomorrow.", author: "Vikram Malhotra", timestamp: "2026-05-21 03:20 PM" }
    ],
    timeline: [
      { id: "t-8-1", type: "call", title: "Call received", detail: "Requested home test drive.", timestamp: "2026-05-21 03:00 PM" }
    ]
  }
];

export const SALESPEOPLE = ["Vikram Malhotra", "Anjali Sen", "Rohan Das"];

export const CARS_CATALOG = [
  "Hyundai Creta",
  "Kia Seltos",
  "Mahindra XUV700",
  "Tata Harrier",
  "Tata Safari"
];

export const SOURCES = [
  "Google Ads",
  "Instagram Campaign",
  "Facebook Page",
  "Direct Walk-in",
  "Referral"
];

export const ACTIVITY_FEED = [
  { id: "act-1", salesperson: "Vikram Malhotra", action: "booked a test drive", target: "Rahul Sharma", time: "10 mins ago" },
  { id: "act-2", salesperson: "Anjali Sen", action: "sent brochure to", target: "Priya Verma", time: "45 mins ago" },
  { id: "act-3", salesperson: "Rohan Das", action: "added a note to", target: "Sanjay Singhania", time: "1 hour ago" },
  { id: "act-4", salesperson: "Vikram Malhotra", action: "marked booking as Converted for", target: "Karan Johar", time: "2 hours ago" },
  { id: "act-5", salesperson: "Rohan Das", action: "completed a showroom test drive with", target: "Amit Patel", time: "3 hours ago" }
];
