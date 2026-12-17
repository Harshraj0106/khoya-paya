import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Shell } from './components/Shell'
import { Shop } from './pages/Shop'

const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [{ path: '/', element: <Shop /> }],
  },
])

export const App = () => <RouterProvider router={router} />
