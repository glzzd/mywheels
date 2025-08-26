// src/App.jsx
import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { websiteRoutes } from "@/routes/websiteRoutes";
// import ScrollToTop from "@/components/shared/ScrollToTop";

function App() {
  const element = useRoutes(websiteRoutes);

  return (
    <>
      {/* <ScrollToTop /> */}
      <Suspense fallback={<div className="p-6">Yüklənir...</div>}>
        {element}
      </Suspense>
    </>
  );
}

export default App;