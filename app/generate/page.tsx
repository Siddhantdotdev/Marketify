"use client";

import { useState } from "react";

export default function GeneratePage() {
  const [form, setForm] = useState({
    type: "",
    audience: "",
    budget: "",
    goal: "",
  });

  const handleSubmit = async () => {
    const res = await fetch("/api/generate-plan", {
      method: "POST",
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Generate Marketing Plan</h1>

      <input
        placeholder="Startup type"
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="block mb-2 p-2 text-black"
      />

      <input
        placeholder="Audience"
        onChange={(e) => setForm({ ...form, audience: e.target.value })}
        className="block mb-2 p-2 text-black"
      />

      <input
        placeholder="Budget"
        onChange={(e) => setForm({ ...form, budget: e.target.value })}
        className="block mb-2 p-2 text-black"
      />

      <input
        placeholder="Goal"
        onChange={(e) => setForm({ ...form, goal: e.target.value })}
        className="block mb-2 p-2 text-black"
      />

      <button
        onClick={handleSubmit}
        className="bg-white text-black px-4 py-2 mt-4"
      >
        Generate
      </button>
    </div>
  );
}