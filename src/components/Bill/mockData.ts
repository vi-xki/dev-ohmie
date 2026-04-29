export interface BillItem {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface BillData {
    invoiceNumber: string;
    date: string;
    dueDate: string;
    customerName: string;
    customerAddress: string;
    customerPhone: string;
    customerEmail: string;
    items: BillItem[];
    subtotal: number;
    taxRate: number;
    taxAmount: number;
    discount: number;
    total: number;
    status: 'Paid' | 'Unpaid' | 'Pending';
    notes?: string;
}

export const mockBills: Record<string, BillData> = {
    VijayKumar: {
        invoiceNumber: "INV-20260304-002",
        date: "2026-04-25",
        dueDate: "2026-04-25",
        customerName: "Vijay Kumar",
        customerAddress: "Velandipalayam, Coimbatore, Tamil Nadu, India",
        customerPhone: "+91 9489662444",
        customerEmail: "",
        items: [
            {
                id: "1",
                description: "Jet pump cleaning",
                quantity: 1,
                unitPrice: 1200,
                total: 1200
            },
            {
                id: "2",
                description: "Capacitor",
                quantity: 1,
                unitPrice: 950,
                total: 950
            }
        ],
        subtotal: 2150,
        taxRate: 18, // 18% GST typical for services in some regions
        taxAmount: 504,
        discount: 104, // flat discount
        total: 2150,
        status: "Paid",
        notes: "Thank you for choosing Ohmie Services! Regular maintenance extends the life of your appliances."
    },
    vikki: {
        invoiceNumber: "INV-20260304-003",
        date: "2026-04-26",
        dueDate: "2026-04-26",
        customerName: "Vikki",
        customerAddress: "Some Address, City, State, Country",
        customerPhone: "+91 1234567890",
        customerEmail: "vikki@example.com",
        items: [
            {
                id: "1",
                description: "AC Repair",
                quantity: 1,
                unitPrice: 1500,
                total: 1500
            },
            {
                id: "2",
                description: "Filter Replacement",
                quantity: 1,
                unitPrice: 800,
                total: 800
            }
        ],
        subtotal: 2300,
        taxRate: 18,
        taxAmount: 414,
        discount: 50,
        total: 2664,
        status: "Unpaid",
        notes: "Payment due within 7 days."
    },
    siddarth: {
        invoiceNumber: "INV-20260304-004",
        date: "2026-04-27",
        dueDate: "2026-04-27",
        customerName: "Siddarth",
        customerAddress: "Coimbatore",
        customerPhone: "+91 63806 57783",
        customerEmail: "test@example.com",
        items: [
            {
                id: "1",
                description: "AC Jet pump cleaning ",
                quantity: 6,
                unitPrice: 6000,
                total: 6000
            },
            {
                id: "2",
                description: "AC Gas-top up",
                quantity: 5,
                unitPrice: 9000,
                total: 9000
            },
            {
                id: "2",
                description: "Foam & White roll",
                quantity: 3,
                unitPrice: 1000,
                total: 1000
            }
        ],
        subtotal: 16000,
        taxRate: 18,
        taxAmount: 414,
        discount: 50,
        total: 16000,
        status: "Paid",
        notes: "Thank you for choosing Ohmie Services! Regular maintenance extends the life of your appliances."
    }
};

// For backward compatibility, keep the old export
export const mockBillData = mockBills.VijayKumar;
