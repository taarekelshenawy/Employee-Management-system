import { useState } from "react";
import useUpdateProfile from "../hooks/useUpdateProfile";

const inputClass =
  "min-w-0 w-full max-w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300 box-border";

export default function Settings() {
  const [email, setEmail] = useState("");
  const [firstName, setfirsName] = useState("");
  const [position, setPosition] = useState("");
  const [bio, setBio] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const mutatation=useUpdateProfile()

  function onSubmit(e){
    e.preventDefault();
    const data ={email,firstName,position,bio};
    mutatation.mutate(data);

  }

  return (
    <div className="p-4 flex flex-col gap-6 w-full min-w-0 max-w-2xl">
      <div>
        <h2 className="font-bold text-xl">Manage your account</h2>
        <p className="text-gray-500 text-sm mt-1">
          Update your profile and security preferences.
        </p>
      </div>

      <section className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm flex flex-col gap-4 w-full min-w-0 max-w-full box-border">
        <h3 className="font-semibold text-gray-900">Profile</h3>
        <form onSubmit={onSubmit}>
        <div className="flex flex-col gap-2">
       
       <label htmlFor="settings-email" className="text-sm font-medium text-gray-700">
         Email
       </label>
       <input
         id="settings-email"
         type="email"
         autoComplete="email"
         placeholder="you@company.com"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
         className={inputClass}
       />
     </div>

     <div className="flex flex-col gap-2">
       <label htmlFor="settings-name" className="text-sm font-medium text-gray-700">
         Name
       </label>
       <input
         id="settings-name"
         type="text"
         autoComplete="name"
         placeholder="Your full name"
         value={firstName}
         onChange={(e) => setfirsName(e.target.value)}
         className={inputClass}
       />
     </div>

     <div className="flex flex-col gap-2">
       <label htmlFor="settings-position" className="text-sm font-medium text-gray-700">
         Position
       </label>
       <input
         id="settings-position"
         type="text"
         autoComplete="organization-title"
         placeholder="e.g. HR Manager"
         value={position}
         onChange={(e) => setPosition(e.target.value)}
         className={inputClass}
       />
     </div>

     <div className="flex flex-col gap-2">
       <label htmlFor="settings-bio" className="text-sm font-medium text-gray-700">
         Bio
       </label>
       <textarea
         id="settings-bio"
         rows={4}
         placeholder="A short bio about your role..."
         value={bio}
         onChange={(e) => setBio(e.target.value)}
         className="min-w-0 w-full max-w-full min-h-24 px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300 resize-y box-border"
       />
     </div>

     <button
       type="submit"
       className="mt-2 h-10 w-fit px-6 bg-blue-700 text-sm font-bold text-white rounded cursor-pointer hover:bg-blue-800"
     >
       Save profile
     </button>
            
         </form>
       
      </section>

      <section className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm flex flex-col gap-4 w-full min-w-0 max-w-full box-border">
        <h3 className="font-semibold text-gray-900">Change password</h3>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="settings-current-password"
            className="text-sm font-medium text-gray-700"
          >
            Current password
          </label>
          <input
            id="settings-current-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="settings-new-password"
            className="text-sm font-medium text-gray-700"
          >
            New password
          </label>
          <input
            id="settings-new-password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="settings-confirm-password"
            className="text-sm font-medium text-gray-700"
          >
            Confirm new password
          </label>
          <input
            id="settings-confirm-password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        <button
          type="button"
          className="mt-2 h-10 w-fit px-6 border border-gray-300 text-sm font-semibold text-gray-800 rounded cursor-pointer hover:bg-gray-50"
        >
          Update password
        </button>
      </section>
    </div>
  );
}


