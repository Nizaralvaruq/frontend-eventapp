export interface EventType{
    ID: number;
    name: string;
    description: string;
    location: string;
    image: string;
    imageId: string;
    datetime: string;
    CreatedAt: string;
    UpdatedAt: string;
    DeletedAt: string | null;
    userId: number;
    listBooking: null | BookingType[];
    user: UserType
};

export interface UserType {
    ID: number;
    name: string;
    email: string;
    CreatedAt?: string;
    UpdatedAt?: string;
    DeletedAt?: string | null;
    password?: string;
    Events: null;
};

export interface ResponseLoginUserType{
    id: number;
    name: string;
    email: string;
    Events: null
}

export interface BookingType {
    "ID": number
    "CreatedAt": string,
    "UpdatedAt": string,
    "DeletedAt": null,
    "bookingCode": string,
    "phone": string,
    "userId": number,
    "eventId": number,
    "user": UserType,
    "event": EventType
}


export interface EventFormData {
    name?: string;
    description?: string;
    location?: string;
    image?: string;
    datetime?: string;
};
