import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@app/layout/AppLayout";

import LandingPage from "@pages/landing/LandingPage";

import ErrorPage from "@app/error/ErrorPage";

import { BooksPage } from "@pages/books/BooksPage";
import { CustomersPage } from "@pages/customers/CustomersPage";
import { WorkersPage } from "@pages/workers/WorkersPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "books",
        element: <BooksPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "workers",
        element: <WorkersPage />,
      },
    ],
  },
]);
