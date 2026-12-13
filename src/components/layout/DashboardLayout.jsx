import { useState } from "react"
import Header from "./Header.jsx" 
import Sidebar from "./Sidebar.jsx"


function DashboardLayout({children}){
    const [activePage, setActivePage] = useState("Dashboard");

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return(
        <div  className="min-h-screen bg-slate-50">
        <Sidebar 
      activePage={activePage}
      setActivePage={setActivePage}
      isOpen={sidebarOpen}
      onClose={()=> setSidebarOpen(false)}
      />

      <div className="lg:ml-64 min-h-screen flex flex-col">
            <Header
        activePage={activePage}
        onMenuClick={()=>setSidebarOpen(true)}
      />
      <main className="flex-1 p-4 md:p-8">
        {children}
      </main>
      </div>
    </div>
    )
}

export default DashboardLayout