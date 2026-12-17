import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Shell } from './components/Shell'
import { Bag } from './pages/Bag'
import { Shop } from './pages/Shop'

const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [
      { path: '/', element: <Shop /> },
      { path: '/bag', element: <Bag /> },
    ],
  },
])

export const App = () => <RouterProvider router={router} />
