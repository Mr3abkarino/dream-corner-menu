import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import ComingSoon from './ComingSoon.jsx'
import './index.css'

// true = صفحة الاستراحة | false = المنيو
const MAINTENANCE_MODE = true

const Menu = lazy(() => import('./RestaurantMenu.jsx'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {MAINTENANCE_MODE ? (
      <ComingSoon />
    ) : (
      <Suspense fallback={null}>
        <Menu />
      </Suspense>
    )}
  </React.StrictMode>,
)
