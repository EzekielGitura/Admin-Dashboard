import { tokens } from "../theme";

export const currencyFormatter = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 0,
});

export const formatCurrency = (amount) => currencyFormatter.format(amount);

export const parkingRates = {
  Saloon: 100,
  SUV: 150,
  Van: 180,
  Truck: 250,
  Motorcycle: 50,
};

export const staffMembers = [
  {
    id: 1,
    name: "Mechanic 1",
    phone: "Not permanent",
    department: "Mechanics",
    role: "Mechanic",
    status: "Active",
  },
  {
    id: 2,
    name: "Car Wash 1",
    phone: "Not permanent",
    department: "Car Wash",
    role: "Wash Attendant",
    status: "Active",
  },
  {
    id: 3,
    name: "Musa Kiptoo",
    phone: "0798 611 204",
    department: "Parking",
    role: "Parking Attendant",
    status: "Active",
  },
  {
    id: 4,
    name: "Parts Admin",
    phone: "Office",
    department: "Parts Store",
    role: "Inventory Admin",
    status: "Active",
  },
  {
    id: 5,
    name: "Mechanic 2",
    phone: "Not permanent",
    department: "Mechanics",
    role: "Mechanic",
    status: "Active",
  },
  {
    id: 6,
    name: "Car Wash 2",
    phone: "Not permanent",
    department: "Car Wash",
    role: "Wash Attendant",
    status: "Active",
  },
];

export const customers = [
  {
    id: 1,
    ownerName: "James Kariuki",
    phone: "0722 100 908",
    plateNumber: "KDA 482Q",
    vehicleType: "SUV",
    lastService: "Brake pad replacement",
  },
  {
    id: 2,
    ownerName: "Mercy Achieng",
    phone: "0718 405 673",
    plateNumber: "KCY 114M",
    vehicleType: "Saloon",
    lastService: "Premium wash",
  },
  {
    id: 3,
    ownerName: "Daniel Mutua",
    phone: "0740 900 311",
    plateNumber: "KDG 908L",
    vehicleType: "Van",
    lastService: "Parking",
  },
  {
    id: 4,
    ownerName: "Susan Wairimu",
    phone: "0791 220 875",
    plateNumber: "KCR 337A",
    vehicleType: "Saloon",
    lastService: "Oil change",
  },
  {
    id: 5,
    ownerName: "Victor Ouma",
    phone: "0706 881 240",
    plateNumber: "KDH 765T",
    vehicleType: "Truck",
    lastService: "Tyre fitting",
  },
];

export const mechanicJobs = [
  {
    id: 1,
    date: "2026-05-17",
    plateNumber: "KDA 482Q",
    ownerName: "James Kariuki",
    service: "Brake pad replacement",
    mechanic: "Mechanic 1",
    amount: 8500,
    cost: 4200,
    status: "Paid",
  },
  {
    id: 2,
    date: "2026-05-17",
    plateNumber: "KCR 337A",
    ownerName: "Susan Wairimu",
    service: "Oil change",
    mechanic: "Mechanic 2",
    amount: 4500,
    cost: 2200,
    status: "Paid",
  },
  {
    id: 3,
    date: "2026-05-16",
    plateNumber: "KDJ 221B",
    ownerName: "Eliud Maina",
    service: "Suspension inspection",
    mechanic: "Mechanic 1",
    amount: 6500,
    cost: 1800,
    status: "Paid",
  },
  {
    id: 4,
    date: "2026-05-15",
    plateNumber: "KDH 765T",
    ownerName: "Victor Ouma",
    service: "Tyre fitting",
    mechanic: "Mechanic 2",
    amount: 7200,
    cost: 3100,
    status: "Paid",
  },
  {
    id: 5,
    date: "2026-04-28",
    plateNumber: "KBU 129R",
    ownerName: "Janet Njeri",
    service: "Engine diagnostics",
    mechanic: "Mechanic 1",
    amount: 5500,
    cost: 1200,
    status: "Paid",
  },
];

export const carWashJobs = [
  {
    id: 1,
    date: "2026-05-17",
    plateNumber: "KCY 114M",
    ownerName: "Mercy Achieng",
    vehicleType: "Saloon",
    package: "Premium wash",
    attendant: "Car Wash 1",
    amount: 700,
    cost: 120,
    status: "Paid",
  },
  {
    id: 2,
    date: "2026-05-17",
    plateNumber: "KDG 908L",
    ownerName: "Daniel Mutua",
    vehicleType: "Van",
    package: "Interior and exterior",
    attendant: "Car Wash 2",
    amount: 1000,
    cost: 160,
    status: "Paid",
  },
  {
    id: 3,
    date: "2026-05-16",
    plateNumber: "KCT 220Y",
    ownerName: "Rose Atieno",
    vehicleType: "SUV",
    package: "Engine wash",
    attendant: "Car Wash 1",
    amount: 1200,
    cost: 250,
    status: "Paid",
  },
  {
    id: 4,
    date: "2026-05-15",
    plateNumber: "KDB 451S",
    ownerName: "Samuel Ndungu",
    vehicleType: "Saloon",
    package: "Basic wash",
    attendant: "Car Wash 2",
    amount: 500,
    cost: 90,
    status: "Paid",
  },
  {
    id: 5,
    date: "2026-04-29",
    plateNumber: "KCL 990P",
    ownerName: "Faith Chebet",
    vehicleType: "SUV",
    package: "Premium wash",
    attendant: "Car Wash 1",
    amount: 900,
    cost: 150,
    status: "Paid",
  },
];

export const parkingSessions = [
  {
    id: 1,
    date: "2026-05-17",
    plateNumber: "KDG 908L",
    ownerName: "Daniel Mutua",
    phone: "0740 900 311",
    vehicleType: "Van",
    attendant: "Musa Kiptoo",
    timeIn: "2026-05-17T08:10:00",
    timeOut: "2026-05-17T11:35:00",
    status: "Checked out",
  },
  {
    id: 2,
    date: "2026-05-17",
    plateNumber: "KAA 618F",
    ownerName: "Paul Kimani",
    phone: "0711 280 412",
    vehicleType: "Saloon",
    attendant: "Musa Kiptoo",
    timeIn: "2026-05-17T09:25:00",
    timeOut: "2026-05-17T10:20:00",
    status: "Checked out",
  },
  {
    id: 3,
    date: "2026-05-17",
    plateNumber: "KDE 774N",
    ownerName: "Hilda Moraa",
    phone: "0788 129 004",
    vehicleType: "SUV",
    attendant: "Musa Kiptoo",
    timeIn: "2026-05-17T12:05:00",
    timeOut: null,
    status: "Parked",
  },
  {
    id: 4,
    date: "2026-05-16",
    plateNumber: "KBY 441W",
    ownerName: "Boniface Kilonzo",
    phone: "0703 667 231",
    vehicleType: "Truck",
    attendant: "Musa Kiptoo",
    timeIn: "2026-05-16T07:00:00",
    timeOut: "2026-05-16T12:45:00",
    status: "Checked out",
  },
  {
    id: 5,
    date: "2026-04-28",
    plateNumber: "KCC 882D",
    ownerName: "Linda Njoki",
    phone: "0729 808 513",
    vehicleType: "Saloon",
    attendant: "Musa Kiptoo",
    timeIn: "2026-04-28T13:15:00",
    timeOut: "2026-04-28T16:05:00",
    status: "Checked out",
  },
];

export const inventoryItems = [
  {
    id: 1,
    partName: "Brake Pads",
    category: "Braking",
    sku: "BRK-240",
    buyingPrice: 2600,
    sellingPrice: 4200,
    quantity: 18,
    reorderLevel: 6,
  },
  {
    id: 2,
    partName: "Engine Oil 5L",
    category: "Fluids",
    sku: "OIL-5L",
    buyingPrice: 1800,
    sellingPrice: 2800,
    quantity: 9,
    reorderLevel: 10,
  },
  {
    id: 3,
    partName: "Air Filter",
    category: "Filters",
    sku: "FLT-AIR",
    buyingPrice: 900,
    sellingPrice: 1600,
    quantity: 24,
    reorderLevel: 8,
  },
  {
    id: 4,
    partName: "Spark Plugs",
    category: "Ignition",
    sku: "IGN-SPK",
    buyingPrice: 550,
    sellingPrice: 950,
    quantity: 5,
    reorderLevel: 12,
  },
  {
    id: 5,
    partName: "Wiper Blades",
    category: "Accessories",
    sku: "ACC-WIP",
    buyingPrice: 700,
    sellingPrice: 1200,
    quantity: 15,
    reorderLevel: 7,
  },
];

export const partsSales = [
  {
    id: 1,
    date: "2026-05-17",
    partName: "Brake Pads",
    quantity: 2,
    unitPrice: 4200,
    unitCost: 2600,
    attendant: "Parts Admin",
    customerName: "James Kariuki",
    plateNumber: "KDA 482Q",
    status: "Paid",
  },
  {
    id: 2,
    date: "2026-05-16",
    partName: "Engine Oil 5L",
    quantity: 1,
    unitPrice: 2800,
    unitCost: 1800,
    attendant: "Parts Admin",
    customerName: "Susan Wairimu",
    plateNumber: "KCR 337A",
    status: "Paid",
  },
  {
    id: 3,
    date: "2026-04-29",
    partName: "Air Filter",
    quantity: 3,
    unitPrice: 1600,
    unitCost: 900,
    attendant: "Parts Admin",
    customerName: "Janet Njeri",
    plateNumber: "KBU 129R",
    status: "Paid",
  },
];

export const getParkingRate = (vehicleType) => parkingRates[vehicleType] || 100;

export const getBillableHours = (timeIn, timeOut) => {
  if (!timeIn || !timeOut) return 0;
  const start = new Date(timeIn);
  const end = new Date(timeOut);
  const diff = end.getTime() - start.getTime();

  if (Number.isNaN(diff) || diff <= 0) return 0;
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60)));
};

export const getParkingCharge = (session) =>
  getBillableHours(session.timeIn, session.timeOut) *
  getParkingRate(session.vehicleType);

export const enrichedParkingSessions = parkingSessions.map((session) => ({
  ...session,
  rate: getParkingRate(session.vehicleType),
  billableHours: getBillableHours(session.timeIn, session.timeOut),
  amount: getParkingCharge(session),
  cost: 0,
}));

export const enrichedPartsSales = partsSales.map((sale) => ({
  ...sale,
  amount: sale.quantity * sale.unitPrice,
  cost: sale.quantity * sale.unitCost,
}));

export const payments = [
  ...mechanicJobs.map((job) => ({
    id: `mechanic-${job.id}`,
    date: job.date,
    department: "Mechanics",
    plateNumber: job.plateNumber,
    customerName: job.ownerName,
    description: job.service,
    staff: job.mechanic,
    amount: job.amount,
    cost: job.cost,
    status: job.status,
  })),
  ...carWashJobs.map((job) => ({
    id: `wash-${job.id}`,
    date: job.date,
    department: "Car Wash",
    plateNumber: job.plateNumber,
    customerName: job.ownerName,
    description: job.package,
    staff: job.attendant,
    amount: job.amount,
    cost: job.cost,
    status: job.status,
  })),
  ...enrichedParkingSessions
    .filter((session) => session.status === "Checked out")
    .map((session) => ({
      id: `parking-${session.id}`,
      date: session.date,
      department: "Parking",
      plateNumber: session.plateNumber,
      customerName: session.ownerName,
      description: `${session.billableHours} billable hour(s)`,
      staff: session.attendant,
      amount: session.amount,
      cost: session.cost,
      status: session.status,
    })),
  ...enrichedPartsSales.map((sale) => ({
    id: `parts-${sale.id}`,
    date: sale.date,
    department: "Parts Store",
    plateNumber: sale.plateNumber,
    customerName: sale.customerName,
    description: `${sale.quantity} x ${sale.partName}`,
    staff: sale.attendant,
    amount: sale.amount,
    cost: sale.cost,
    status: sale.status,
  })),
].sort((a, b) => new Date(b.date) - new Date(a.date));

export const getRevenue = (records) =>
  records.reduce((sum, record) => sum + Number(record.amount || 0), 0);

export const getCost = (records) =>
  records.reduce((sum, record) => sum + Number(record.cost || 0), 0);

export const getProfit = (records) => getRevenue(records) - getCost(records);

export const departmentRevenue = [
  "Mechanics",
  "Car Wash",
  "Parking",
  "Parts Store",
].map((department) => {
  const departmentPayments = payments.filter(
    (payment) => payment.department === department
  );

  return {
    department,
    revenue: getRevenue(departmentPayments),
    profit: getProfit(departmentPayments),
  };
});

export const departmentPieData = departmentRevenue.map((item) => ({
  id: item.department,
  label: item.department,
  value: item.revenue,
}));

export const monthlyRevenueData = [
  {
    month: "Jan",
    Mechanics: 42000,
    "Car Wash": 7600,
    Parking: 8800,
    "Parts Store": 19800,
  },
  {
    month: "Feb",
    Mechanics: 53800,
    "Car Wash": 9200,
    Parking: 10400,
    "Parts Store": 22400,
  },
  {
    month: "Mar",
    Mechanics: 60200,
    "Car Wash": 11200,
    Parking: 12600,
    "Parts Store": 26400,
  },
  {
    month: "Apr",
    Mechanics: 68500,
    "Car Wash": 13800,
    Parking: 15400,
    "Parts Store": 31200,
  },
  {
    month: "May",
    Mechanics: departmentRevenue.find((item) => item.department === "Mechanics")
      .revenue,
    "Car Wash": departmentRevenue.find((item) => item.department === "Car Wash")
      .revenue,
    Parking: departmentRevenue.find((item) => item.department === "Parking")
      .revenue,
    "Parts Store": departmentRevenue.find(
      (item) => item.department === "Parts Store"
    ).revenue,
  },
];

export const lineRevenueData = [
  {
    id: "Mechanics",
    color: tokens("dark").redAccent[500],
    data: monthlyRevenueData.map((item) => ({
      x: item.month,
      y: item.Mechanics,
    })),
  },
  {
    id: "Car Wash",
    color: tokens("dark").blueAccent[500],
    data: monthlyRevenueData.map((item) => ({
      x: item.month,
      y: item["Car Wash"],
    })),
  },
  {
    id: "Parking",
    color: tokens("dark").grey[100],
    data: monthlyRevenueData.map((item) => ({
      x: item.month,
      y: item.Parking,
    })),
  },
  {
    id: "Parts Store",
    color: tokens("dark").redAccent[300],
    data: monthlyRevenueData.map((item) => ({
      x: item.month,
      y: item["Parts Store"],
    })),
  },
];

export const totalRevenue = getRevenue(payments);
export const totalProfit = getProfit(payments);
export const activeParkingCount = enrichedParkingSessions.filter(
  (session) => session.status === "Parked"
).length;
export const lowStockItems = inventoryItems.filter(
  (item) => item.quantity <= item.reorderLevel
);
export const inventoryValue = inventoryItems.reduce(
  (sum, item) => sum + item.sellingPrice * item.quantity,
  0
);
