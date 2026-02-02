import Login from './components/Login'
import Profile from './components/Profile'
import UserContextProvider from './context/UserContextProvider'

function App() {
  return (
    <UserContextProvider>
      <div className="w-screen h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white flex items-center justify-center px-6">
        <div className="w-full max-w-2xl space-y-8">
          <h1 className="text-4xl font-bold tracking-tight text-center">
            React Aur Flow
          </h1>

          <Login />
          <Profile />
        </div>
      </div>
    </UserContextProvider>
  )
}

export default App
