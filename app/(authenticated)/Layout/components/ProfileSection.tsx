"use client";

import { Button } from "@/components/ui/button";

const ProfileSection = () => {
  // STATIC user data (matches your schema)
  const user = {
    name: "Aadarsha Khatri",
    email: "aadarsha@example.com",
    role: "MEMBER",
    in_house: true,
    pfp: null,
    createdAt: "2025-01-01T00:00:00.000Z",
    Home: [1, 2],        // just showing count
    member: [1],
    receipt: [],
    buyer: [],
    splits: [],
  };

  return (
    <section className="w-full">
      <div className="w-full flex flex-col justify-center items-center gap-6">

        {/* MAIN CONTAINER */}
        <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-6 p-4">

          {/* LEFT SIDE IMAGE */}
          <div className="md:w-1/3">
            <img
              src={user.pfp || "https://picsum.photos/400/400"}
              alt="Profile"
              className="rounded-lg w-full h-full object-cover"
            />
          </div>

          {/* RIGHT SIDE INFO */}
          <div className="flex-1 flex flex-col gap-3">

            {/* NAME + EDIT BUTTON */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                <h1 className="text-2xl font-bold">{user.name}</h1>
              </div>
              <Button size="sm">Edit Profile</Button>
            </div>

            {/* DETAILS */}
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>📧 {user.email}</li>
              <li>🏠 In House: {user.in_house ? "Yes" : "No"}</li>
              <li>🏡 Homes: {user.Home.length}</li>
              <li>👥 Member of Homes: {user.member.length}</li>
              <li>🧾 Receipts: {user.receipt.length}</li>
              <li>🛒 Groceries Bought: {user.buyer.length}</li>
              <li>💸 Splits: {user.splits.length}</li>
              <li>📅 Joined: {new Date(user.createdAt).toLocaleDateString()}</li>
            </ul>

          </div>
        </div>

        {/* SUMMARY SECTION */}
        <div className="w-full max-w-5xl mx-auto border-t pt-3 text-sm text-muted-foreground">
          Summary or additional static info goes here.
        </div>

      </div>
    </section>
  );
};

export default ProfileSection;
