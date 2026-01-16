const kpisData = [
  { id: 1, label: "Home", value: '', type: "FR", url: "force_requisitions" },
  { id: 2, label: "Force Requisition", value: 373, type: "stations", url: "stations" },
  { id: 3, label: "Human Resource", value: 2, type: "hr", url: "hr" },
  { id: 4, label: "FIR", value: 20, type: "fir", url: "fir" },
  { id: 5, label: "Inventory", type: "ims", url: "inventory" },
  { id: 6, label: "Financial", value: "4 M", type: "TF", url: "financial" },
  { id: 7, label: "Vehicles", value: 8, type: "tv", url: "vehicles" },
  { id: 8, label: "Tenders", value: 8, type: "TT", url: "tenders" },
];

const departmentData = [
  { name: "Public Nuisance", completed: 60, pending: 10, inProgress: 20, Withdrawn: 5 },
  { name: "Anti-Hoarding", completed: 50, pending: 8, inProgress: 15, Withdrawn: 3 },
  { name: "Anti-Encroachment", completed: 120, pending: 30, inProgress: 50, Withdrawn: 20 },
  { name: "Price Control", completed: 90, pending: 20, inProgress: 30, Withdrawn: 10 },
  { name: "Eviction", completed: 70, pending: 15, inProgress: 25, Withdrawn: 8 },
];


const items = [
  {
    category: "Vehicles",
    icon: carIcon,
    label: "Vehicles",
    sub: [
      { name: "Single Cabin", val: 1 },
      { name: "Double Cabin GRS", val: 2 },
      { name: "Toyota Yaris", val: 3 },
    ],
  },
  {
    category: "Motor Bikes",
    icon: motorbikeIcon,
    label: "Motor Bikes",
    sub: [
      { name: "125 cc", val: 2 },
      { name: "100 cc", val: 3 },
      { name: "e-Bike", val: 1 },
    ],
  },
  {
    category: "Weapons",
    icon: pistolIcon,
    label: "Guns",
    sub: [
      { name: "Pistol", val: 4 },
      { name: "Pepper Gun", val: 5 },
      { name: "Bullets", val: 1 },
    ],
  },
  {
    category: "Furniture",
    icon: furnitureIcon,
    label: "Furniture",
    sub: [
      { name: "Reception Desk", val: 3 },
      { name: "Waiting Chairs", val: 6 },
      { name: "Work-Stations", val: 3 },
    ],
  },
  {
    category: "Uniform",
    icon: uniformIcon,
    label: "Uniform Accessories",
    sub: [
      { name: "Uniform", val: 2 },
      { name: "DMS Shoes", val: 5 },
      { name: "PERA Badge", val: 5 },
    ],
  },
  {
    category: "IT Equipment",
    icon: itIcon,
    label: "IT Equipment",
    sub: [
      { name: "Laptop", val: 4 },
      { name: "Tablet", val: 2 },
      { name: "Mobile Phone", val: 1 },
    ],
  },
  {
    category: "Protective",
    icon: protections, // ⚠️ You don’t have a protective icon yet, placeholder used
    label: "Protective Gear",
    sub: [
      { name: "Motorcycle Helmet", val: 1 },
      { name: "Baton", val: 2 },
      { name: "Riot Helmet", val: 1 },
    ],
  },
];


const designationData = [
  { name: "Irfan Ali", paid: 120, unpaid: 30 },
  { name: "Faheem Ahmad", paid: 90, unpaid: 20 },
  { name: "Ahsan Muhmood", paid: 80, unpaid: 25 },
  { name: "Usam Arshid", paid: 110, unpaid: 40 },
  { name: "Ali Ahmad", paid: 95, unpaid: 15 },
  { name: "Yasir Hameed", paid: 105, unpaid: 20 },
  { name: "Bilal Khan", paid: 130, unpaid: 35 },

  { name: "Zeeshan Malik", paid: 115, unpaid: 22 },
];

const inspectionData = {
  Sealed: 123,
  "No Offenses": 231,
  Warnings: 210,
  FIRs: 120,
  Challans: 131,
};



const rawDepartments = [
  { station: "EO", allocated: 33, utilized: 33 },
  { station: "Sergent", allocated: 32, utilized: 44 },
  { station: "IO", allocated: 53, utilized: 32 },
  { station: "Sr.Sergent", allocated: 47, utilized: 65 },
  { station: "Prosecutor", allocated: 54, utilized: 58 },
  { station: "SSO", allocated: 64, utilized: 56 },
];


const countList = [
  { name: "Challan", requisition: 34 },
  { name: "FIR", requisition: 67 },
  { name: "Cease", requisition: 34 },
];

const monthlyData = useMemo(() => [
  { month: "Jan", Challan: 120, FIR: 40, Cease: 15, Amount: 200000 },
  { month: "Feb", Challan: 90, FIR: 35, Cease: 12, Amount: 180000 },
  { month: "Mar", Challan: 150, FIR: 50, Cease: 20, Amount: 250000 },
  { month: "Apr", Challan: 110, FIR: 45, Cease: 18, Amount: 220000 },
  { month: "May", Challan: 130, FIR: 55, Cease: 22, Amount: 300000 },
  { month: "Jun", Challan: 140, FIR: 60, Cease: 25, Amount: 350000 },
], []);

const departments = [
  { name: "PERA", requisition: 34, date: "2 Dec" },
  { name: "Punjab Food Authority", requisition: 67, date: "3 Dec" },
  { name: "LDA", requisition: 34, date: "4 Dec" },
  { name: "PHA", requisition: 70, date: "5 Dec" },
  { name: "Transport Authority", requisition: 65, date: "6 Dec" },
];


 

export const kpis = [
  { id: 'enforcement', label: 'Enforcement', value: 35 },
  { id: 'field_staff', label: 'Field Staff', value: 482 },
  { id: 'inspections', label: 'Inspections', value: 1276 },
  { id: 'fines', label: 'Total Fines Imposed', value: 18450000, unit: 'PKR' },
  { id: 'firs', label: 'FIRs Registered', value: 321 },
  { id: 'complaints_resolved', label: 'Complaints Resolved', value: 78, unit: '%' }
]

export const lineSeries = [
  { date: '2025-10-01', inspections: 40, fines: 120000 },
  { date: '2025-10-05', inspections: 55, fines: 150000 },
  { date: '2025-10-10', inspections: 75, fines: 220000 },
  { date: '2025-10-15', inspections: 90, fines: 310000 },
  { date: '2025-10-20', inspections: 110, fines: 380000 },
  { date: '2025-10-25', inspections: 130, fines: 460000 }
]

export const funnelStages = [
  { name: 'Received', value: 420 },
  { name: 'Under Review', value: 210 },
  { name: 'Resolved', value: 330 }
]

export const attendance = { present: 89, absent: 11, breakdown: [
  { tehsil: 'Tehsil A', value: 89 },
  { tehsil: 'Tehsil B', value: 92 },
  { tehsil: 'Tehsil C', value: 88 },
  { tehsil: 'Tehsil D', value: 85 }
] }

export const topStations = [
  { id: 1, name: "Irfan Ali", designation: "EO", score: 92 },
  { id: 2, name: "Ahmad Khan", designation: "IO", score: 86 },
  { id: 3, name: "Faheem", designation: "Sergent", score: 78 },
  { id: 4, name: "Abid Khan", designation: "Sr Sergent", score: 73 },
  { id: 5, name: "Hussain", designation: "Prosecuter", score: 65 },
  { id: 6, name: "Usman", designation: "SSO", score: 60 },
];




export const alerts = [
  { id: 1, label: 'Pending FIRs', count: 8, severity: 'warning' },
  { id: 2, label: 'Overdue Requisition', count: 5, severity: 'error' },
  { id: 3, label: 'Unresolved Complaints', count: 12, severity: 'error' }
]
