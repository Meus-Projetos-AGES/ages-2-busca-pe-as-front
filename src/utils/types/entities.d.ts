type Role = {
    id: number;
    enumerator: string;
    upstringd_at: string;
    created_at: string;
    users: User[];
};

type User = {
    id: number;
    username: string;
    email: string;
    password: string;
    document_number: string;
    is_active: boolean;
    role_id: number;
    upstringd_at: string;
    created_at: string;
    role: Role;
    Seller?: Seller;
    Buyer?: Buyer;
    PurchaseUser: PurchaseUser[];
};

type Seller = {
    user_id: number;
    seller_code: string;
    company_name: string;
    trading_name: string;
    document_number: string;
    email: string;
    phone_country_code: string;
    phone_area_code: string;
    phone_number: string;
    street: string;
    neighborhood: string;
    number: string;
    city: string;
    state: string;
    complement: string;
    postal_code: string;
    upstringd_at: string;
    created_at: string;
    user: User;
    Car: Car[];
};

type Buyer = {
    user_id: number;
    company_name: string;
    trading_name: string;
    document_number: string;
    email: string;
    phone_country_code: string;
    phone_area_code: string;
    phone_number: string;
    street: string;
    neighborhood: string;
    number: string;
    city: string;
    state: string;
    complement: string;
    postal_code: string;
    upstringd_at: string;
    created_at: string;
    user: User;
};

type Brand = {
    id: number;
    enumerator: string;
    upstringd_at: string;
    created_at: string;
    models: Model[];
};

type Model = {
    id: number;
    enumerator: string;
    brand_id: number;
    upstringd_at: string;
    created_at: string;
    brand: Brand;
    cars: Car[];
};

type Car = {
    id: number;
    seller_id: number;
    model_id: number;
    release_year: string;
    cost: number;
    purchase_string: string;
    upstringd_at: string;
    created_at: string;
    seller: Seller;
    model: Model;
    parts: Part[];
};

type PartStatus = {
    id: number;
    enumerator: string;
    upstringd_at: string;
    created_at: string;
    parts: Part[];
};

type PartType = {
    id: number;
    enumerator: string;
    upstringd_at: string;
    created_at: string;
    parts: Part[];
};

type Part = {
    id: number;
    car_id: number;
    part_status_id: number;
    part_type_id: number;
    description: string;
    price: number;
    upstringd_at: string;
    created_at: string;
    car: Car;
    part_status: PartStatus;
    part_type: PartType;
    purchases: Purchase[];
    PurchasePart: PurchasePart[];
};

type PurchaseStatus = {
    id: number;
    enumerator: string;
    upstringd_at: string;
    created_at: string;
    purchases: Purchase[];
};

type Purchase = {
    id: number;
    purchase_status_id: number;
    description: string;
    upstringd_at: string;
    created_at: string;
    purchase_status: PurchaseStatus;
    parts: Part[];
    PurchaseUser: PurchaseUser[];
    PurchasePart: PurchasePart[];
};

type PurchaseRole = {
    id: number;
    enumerator: string;
    upstringd_at: string;
    created_at: string;
};

type PurchaseUser = {
    user_id: number;
    purchase_id: number;
    role_id: number;
    upstringd_at: string;
    created_at: string;
    user: User;
    purchase: Purchase;
};

type PurchasePart = {
    purchase_id: number;
    part_id: number;
    purchase: Purchase;
    part: Part;
};