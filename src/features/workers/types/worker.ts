export interface Worker {
    librarianId: string;
    firstname: string;
    lastname: string;
    email: string;
    libraryWorkerAddress: Array<{
        streetNumber: string;
        streetName: string;
        city: string;
        province: string;
        postalCode: string;
    }>;
    position: Array<{
        positionTitle: string;
    }>;
    librarianPhoneNumber: Array<{
        phoneNumber: string;
        type: string;
    }>;
    links: Array<{
        rel: string;
        href: string;
    }>;
}