import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {
  const { user } = useContext(UserContext)

  if (!user)
    return (
      <div className="text-center text-slate-400">
        Please login to continue
      </div>
    )

  return (
    <div className="w-full bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 text-center">
      <p className="text-lg">
        Welcome back,
        <span className="ml-2 font-bold text-emerald-400">
          {user.username}
        </span>
      </p>
    </div>
  )
}

export default Profile
