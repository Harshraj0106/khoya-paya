import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Shell } from './components/Shell'
import { Bag } from './pages/Bag'
import { Checkout } from './pages/Checkout'
import { Coupons } from './pages/Coupons'
import { Shop } from './pages/Shop'

const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [
      { path: '/', element: <Shop /> },
      { path: '/bag', element: <Bag /> },
      { path: '/coupons', element: <Coupons /> },
      { path: '/checkout', element: <Checkout /> },
    ],
  },
])

export const App = () => <RouterProvider router={router} />
