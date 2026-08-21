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
    listBooking: null;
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
export interface EventFormData {
    name?: string;
    description?: string;
    location?: string;
    image?: string;
    datetime?: string;
};
