import Home, { loaderHome } from "./pages/Home.jsx";
import Products, { loaderProductsPublic } from "./pages/Products.jsx";
import Article from "./pages/Article.jsx";
import ArticleDetail, { loaderArticleDetail, ArticleDetailError } from "./pages/ArticleDetail.jsx";
import Contact, { actionContact } from "./pages/Contact.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { BrowserRouter as Router, Routes, Route, createBrowserRouter, RouterProvider } from "react-router-dom";
import AdminDashboardPage, { loaderDashboard } from "./pages/admin/AdminDashboardPage.jsx";
import AdminProductPage, { actionProducts, loaderProducts } from "./pages/admin/AdminProductPage.jsx";
import AdminCategoriesPage, { actionCategories, loaderCategories } from "./pages/admin/AdminCategoriesPage.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import AdminSettingPage, { actionSettings, loaderSettings } from "./pages/admin/AdminSettingPage.jsx";
import UserLayout from "./layouts/UserLayout.jsx";
import Error from "./pages/Error.jsx";
import { Bounce, ToastContainer } from "react-toastify";
import ProductDetail, { loaderProductDetail, ProductDetailError } from "./pages/ProductDetail.jsx";
import ProductsSkeleton from "./components/Products/ProductsSkeleton.jsx";
import { Analytics } from "@vercel/analytics/react";

function HydrateFallback() {
  return (
    <div className="flex items-center justify-center h-screen">
      <p>Loading...</p>
    </div>
  );
}

// Only customer visits are counted: admin pages (including login) are dropped before sending
function skipAdminPages(event) {
  return new URL(event.url).pathname.startsWith("/admin") ? null : event;
}

function App() {
  
  const router = createBrowserRouter([
    {
      path: '/',
      element: <UserLayout />,
      errorElement: <Error />,
      HydrateFallback,
      children: [
        { 
          index: true,
          element: <Home />,
          loader: loaderHome
        },
        {
          path: 'products',
          element: <Products />,
          loader: loaderProductsPublic,
          // Hard reload of /products: show the page-shaped skeleton inside the layout instead of the root "Loading..."
          HydrateFallback: ProductsSkeleton
        },
        {
          path: 'products/:slug',
          element: <ProductDetail />,
          loader: loaderProductDetail,
          // Not found / failed load: keep Navbar and Footer instead of the root error page
          errorElement: <ProductDetailError />
        },
        {
          path: 'article',
          element: <Article />
        },
        {
          path: 'article/:id/:slug?',
          element: <ArticleDetail />,
          loader: loaderArticleDetail,
          errorElement: <ArticleDetailError />
        },
        {
          path: 'contact',
          element: <Contact />,
          action: actionContact
        },
        {
          path: 'admin/login',
          element: <AdminLogin />
        }
      ]
    },
    {
      path: '/admin',
      element: (
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      ),
      errorElement: <Error />,
      HydrateFallback,
      children: [
        {
          index: true,
          element: <AdminDashboardPage />,
          loader: loaderDashboard
        },
        {
          path: 'products',
          element: <AdminProductPage />,
          loader: loaderProducts,
          action: actionProducts
        },
        {
          path: 'categories',
          element: <AdminCategoriesPage />,
          loader: loaderCategories,
          action: actionCategories
        },
        {
          path: 'setting',
          element: <AdminSettingPage />,
          loader: loaderSettings,
          action: actionSettings
        },
      ]
    }
  ])
  return (
    <>
      <ToastContainer 
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
      />
      <RouterProvider router={router}/>
      <Analytics beforeSend={skipAdminPages} />
    </>
    // <Router>
    //     <Routes>
    //       <Route path="/" element={<Home />} />
    //       <Route path='/product' element={<Product />} />
    //       <Route path='/article' element={<Article />} />
    //       <Route path='/contact' element={<Contact />} />
    //       <Route path='/admin/login' element={<AdminLogin />} />

    //       <Route 
    //         path="/admin"
    //         element={
    //           <ProtectedRoute>
    //             <AdminLayout />
    //           </ProtectedRoute>
    //         }
    //       >
    //         <Route 
    //           index
    //           element={<AdminDashboardPage />}
    //         />

    //         <Route 
    //           path="products"
    //           element={<AdminProductPage />}
    //         />

    //         <Route 
    //           path="categories"
    //           element={<AdminCategoriesPage />}
    //         />
    //         <Route 
    //           path="setting"
    //           element={<AdminSettingPage />}
    //         />
    //       </Route>
          
    //     </Routes>
        
    // </Router>
  )
}

export default App
