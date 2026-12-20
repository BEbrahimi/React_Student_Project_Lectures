
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from './pages/Dashboard'
import Students from './pages/Students/Students'


function App() {
  
  return (
    <div>
      <DashboardLayout>
        <Students />
      </DashboardLayout>
      
    </div>
  )
}

export default App
