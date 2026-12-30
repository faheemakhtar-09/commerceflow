import { createBrowserRouter, Navigate } from 'react-router'
import { RequireLogin } from '../auth/RequireLogin'
import { AuthLayout } from '../layouts/AuthLayout'
import { SellerLayout } from '../layouts/SellerLayout'
import { StoreLayout } from '../layouts/StoreLayout'
import { EmailLoginPage } from '../pages/auth/EmailLoginPage'
import { EmailRegisterPage } from '../pages/auth/EmailRegisterPage'
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage'
import { LoginPage } from '../pages/auth/LoginPage'
import { RegisterPage } from '../pages/auth/RegisterPage'
import { HomePage } from '../pages/HomePage'
import { MessagePage } from '../pages/MessagePage'
import { ApplyPage } from '../pages/seller/ApplyPage'
import { SellPage } from '../pages/seller/SellPage'
import { SellerStatusPage } from '../pages/seller/SellerStatusPage'

// Linked from the header or footer, but not built yet.
const comingSoonPaths = [
  '/bag',
  '/search',
  '/sale',
  '/category/:slug',
  '/contact',
  '/returns',
  '/track-order',
  '/about',
  '/terms',
  '/privacy',
]

// Loaded only when an admin opens them, so customers do not download them.
const adminRoutes = {
  element: <RequireLogin role="ADMIN" />,
  // Shown for a moment when the site is opened on an admin page.
  hydrateFallbackElement: <></>,
  errorElement: <MessagePage message="errorTitle" />,
  children: [
    {
      path: '/admin',
      lazy: async () => ({
        Component: (await import('../layouts/AdminLayout')).AdminLayout,
      }),
      children: [
        { index: true, element: <Navigate to="/admin/products" replace /> },
        {
          path: 'products',
          lazy: async () => ({
            Component: (await import('../pages/admin/ProductsPage'))
              .ProductsPage,
          }),
        },
        {
          path: 'categories',
          lazy: async () => ({
            Component: (await import('../pages/admin/CatalogGroupPages'))
              .CategoriesPage,
          }),
        },
        {
          path: 'brands',
          lazy: async () => ({
            Component: (await import('../pages/admin/CatalogGroupPages'))
              .BrandsPage,
          }),
        },
        {
          path: 'links',
          lazy: async () => ({
            Component: (await import('../pages/admin/MenuLinksPage'))
              .MenuLinksPage,
          }),
        },
        {
          path: 'sellers',
          lazy: async () => ({
            Component: (await import('../pages/admin/SellersPage')).SellersPage,
          }),
        },
        {
          path: 'sellers/:id',
          lazy: async () => ({
            Component: (await import('../pages/admin/SellerPage')).SellerPage,
          }),
        },
        {
          path: 'users',
          lazy: async () => ({
            Component: (await import('../pages/admin/UsersPage')).UsersPage,
          }),
        },
        {
          path: 'themes',
          lazy: async () => ({
            Component: (await import('../pages/admin/ThemesPage')).ThemesPage,
          }),
        },
        { path: '*', element: <MessagePage message="notFound" /> },
      ],
    },
  ],
}

export const router = createBrowserRouter([
  adminRoutes,
  {
    element: <AuthLayout />,
    errorElement: <MessagePage message="errorTitle" />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/login/email', element: <EmailLoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/register/email', element: <EmailRegisterPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  {
    element: <StoreLayout />,
    errorElement: <MessagePage message="errorTitle" />,
    children: [
      { index: true, element: <HomePage /> },
      ...comingSoonPaths.map((path) => ({
        path,
        element: <MessagePage message="comingSoon" />,
      })),
      {
        element: <RequireLogin />,
        children: [
          { path: '/account', element: <MessagePage message="comingSoon" /> },
        ],
      },
      {
        element: <SellerLayout />,
        children: [
          { path: '/sell', element: <SellPage /> },
          {
            element: <RequireLogin />,
            children: [
              { path: '/sell/apply', element: <ApplyPage /> },
              { path: '/sell/status', element: <SellerStatusPage /> },
            ],
          },
        ],
      },
      { path: '*', element: <MessagePage message="notFound" /> },
    ],
  },
])
