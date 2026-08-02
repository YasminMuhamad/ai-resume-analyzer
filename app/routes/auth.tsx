import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router';
import { usePuterStore } from '~/lib/putur'

export const meta = () => {
  return [
    { title: "Resumind | Auth" },
    { name: "description", content: "Log into your account" },
  ];
}

const auth = () => {
  const { isLoading, auth } = usePuterStore();
  const location = useLocation();
  const next = location.search.split('next=')[1] || '/';
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) navigate(next);
  }, [auth.isAuthenticated, next, navigate]);

  return (
    <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="gradient-border shadow-lg w-full max-w-md sm:max-w-lg">
        <section className="flex flex-col gap-6 sm:gap-8 bg-white rounded-2xl p-6 sm:p-10 w-full items-center">
          <div className="flex flex-col items-center gap-2 text-center w-full">
            <h1 className="text-2xl sm:text-4xl font-bold">Welcome</h1>
            {!auth.isAuthenticated && (
              <h2 className="text-sm sm:text-base text-gray-600">Log In to Continue Your Job Journey</h2>
            )}
          </div>
          <div className="w-full flex justify-center">
            {isLoading ? (
              <button className="auth-button animate-pulse w-full">
                <p className="text-sm sm:text-2xl">Signing you in...</p>
              </button>
            ) : (
              <>
                {auth.isAuthenticated ? (
  <button className="auth-button w-full" onClick={auth.signOut}>
    <p className="text-sm sm:text-2xl">Sign Out</p>
  </button>
) : (
  <button className="auth-button w-full" onClick={auth.signIn}>
    <p className="text-sm sm:text-2xl">Sign In</p>
  </button>
)}
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default auth