import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HeroUIProvider } from "@heroui/react";
import { RouterProvider } from 'react-router/dom';
import { router } from './router.ts';
import './index.css'


createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <HeroUIProvider>
      <RouterProvider router={router}>
      </RouterProvider>
    </HeroUIProvider>
  // </StrictMode>
)
