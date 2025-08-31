export const deleteAllSlots = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("You are not authenticated");

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/api/v1/slots/deleteAllSlots`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Hiba lépett fel a törlés során!");
  }

  return data; // visszaadjuk a szerver üzenetét
};
