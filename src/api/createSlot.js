export const createSlot = async ({ dates, slots, dateIso }) => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/v1/slots/createSlot`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ dates, slots, dateIso }),
      }
    );

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Create slot failed");
    }

    return res.json();
  } catch (err) {
    throw new Error(err.message || "Network error");
  }
};
