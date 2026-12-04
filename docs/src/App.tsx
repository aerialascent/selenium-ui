import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { SidebarInset, SidebarProvider, TooltipProvider, ToastProvider, Toaster } from "selenium-ui"
import { DocsSidebar } from "./components/docs-sidebar"
import { Header } from "./components/header"
import { SearchProvider } from "./components/search"
import { DocPage } from "./pages/doc-page"
import { Home } from "./pages/home"
import { NotFound } from "./pages/not-found"

function DocsLayout() {
  return (
    <SidebarProvider shortcut={false} className="h-auto min-h-svh items-start">
      <DocsSidebar />
      <SidebarInset className="min-w-0">
        <Header withSidebar />
        <DocPage />
      </SidebarInset>
    </SidebarProvider>
  )
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ToastProvider>
        <TooltipProvider>
          <SearchProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/docs/*" element={<DocsLayout />} />
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </SearchProvider>
          <Toaster />
        </TooltipProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
