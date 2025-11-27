export interface Loan {
    loanId: string;
    bookId: number;
    accountId: string;
    librarianId: string;
    customer_firstname: string;
    customer_lastname: string;
    librarian_firstname: string;
    librarian_lastname: string;
    title: string;
    author: string;
    loanStatus: string;
    loanDate: string;
    dueDate: string;
    links: Array<{
        rel: string;
        href: string;
    }>;
}