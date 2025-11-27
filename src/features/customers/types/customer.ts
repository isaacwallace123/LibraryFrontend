export interface Customer {
    accountId: string;
    firstname: string;
    lastname: string;
    phoneNumber: string;
    email: string;
    links: Array<{
        rel: string;
        href: string;
    }>;
}