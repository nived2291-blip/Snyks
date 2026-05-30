import React, { useEffect } from 'react';
import { useAuth } from '../Context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Handle processing when a user authenticates via Google Identity Services
  const handleGoogleCredentialResponse = (response) => {
    try {
      // Decode the JWT credential token sent back by Google's authentication server
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const googleUser = JSON.parse(jsonPayload);

      // Construct a clean application user object using registration-level details
      const sessionUser = {
        name: googleUser.name, // Captures their explicit chosen Google registration name
        email: googleUser.email,
        avatar: googleUser.picture,
        role: googleUser.email === 'admin@snyks.in' ? 'admin' : 'customer', // Match your admin rules
        preferredLanguage: localStorage.getItem('snyks_lang') || 'en'
      };

      login(sessionUser);
      navigate('/profile');
    } catch (error) {
      console.error("Google authentication token validation crash:", error);
    }
  };

  useEffect(() => {
    // Redirect away if already authenticated
    if (user) {
      navigate('/profile');
      return;
    }

    // Load Google Sign-In SDK globally if it isn't loaded yet
    if (!window.google) {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = initializeGoogleButton;
      document.head.appendChild(script);
    } else {
      initializeGoogleButton();
    }

    function initializeGoogleButton() {
      // Client ID placeholder: You replace this string with your client id when hosting
      window.google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
        callback: handleGoogleCredentialResponse,
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleSignInButton"),
        { theme: "outline", size: "large", width: "100%", text: "continue_with" }
      );
    }
  }, [user]);

  return (
    <div className="max-w-sm mx-auto bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 mt-8">
      
      <div className="text-center space-y-1">
        <h2 className="text-lg font-black text-slate-900 tracking-tight">Access Your Account</h2>
        <p className="text-xs text-slate-400 font-medium">Sign in to manage your premium sneaker profiles.</p>
      </div>

      {/* Target Render anchor container for Google Web SDK Buttons */}
      <div className="space-y-4">
        <div id="googleSignInButton" className="w-full flex justify-center"></div>
      </div>

    </div>
  );
}
