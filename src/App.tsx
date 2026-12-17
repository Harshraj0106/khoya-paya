import { MotionConfig } from 'framer-motion'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Shell } from './components/Shell'
import { Bag } from './pages/Bag'
import { Checkout } from './pages/Checkout'
import { Coupons } from './pages/Coupons'
import { Crash } from './pages/Crash'
import { NotFound } from './pages/NotFound'
import { Shop } from './pages/Shop'
import { Success } from './pages/Success'

const router = createBrowserRouter([
  {
    element: <Shell />,
    errorElement: <Crash />,
    children: [
      { path: '/', element: <Shop /> },
      { path: '/bag', element: <Bag /> },
      { path: '/coupons', element: <Coupons /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/success', element: <Success /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export const App = () => (
  <MotionConfig reducedMotion="user">
    <RouterProvider router={router} />
  </MotionConfig>
)
