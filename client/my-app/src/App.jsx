import ToastProvider from "./component/ToastProvider"
import AppRouter from "./router/AppRouter"


function App() {

  return (
    <>
      <div className="min-h-screen bg-gray-50 font-sans">
         <ToastProvider>
        <AppRouter/>
        </ToastProvider>
      </div>
    </>
  )
}

export default App
