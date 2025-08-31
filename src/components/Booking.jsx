import {
  QueryClient,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createFormatDate } from "../utils/createFormatDate";
import { createSlot } from "../api/createSlot";

import { useState } from "react";
import { getSlots } from "../api/getSlots";
import { getLastDate } from "../utils/getLastDate";
import { formatDate } from "../utils/formatDate";
import { createSlots } from "../utils/createSlots";
import { deleteAllSlots } from "../api/deleteAllSlots";

function Booking() {
  const [day, setDays] = useState(0);
  const [startDay, setStartDay] = useState("2026-01-01");
  const [localInput, setLocalInput] = useState("");
  const queryClient = useQueryClient();
  //Create slot
  const {
    mutate,
    isPending,
    error: slotError,
  } = useMutation({
    queryKey: ["addSlot"],
    mutationFn: createSlot,
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });
  ///Delete all
  const { isPending: isDeleting, mutate: deleteAll } = useMutation({
    mutationFn: deleteAllSlots,
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });
  ///Get all
  const { isLoading, data } = useQuery({
    queryKey: ["getSlots"],
    queryFn: getSlots,
  });

  if (isLoading || isPending || isDeleting) return <p>...loading</p>;

  const [days, dateIso] = createFormatDate(day, startDay);

  const sortedData = data?.data.sort(
    (a, b) => new Date(b.dateIso) - new Date(a.dateIso)
  );

  const slots = createSlots(8, 9);

  const formattedLastDate = formatDate(sortedData[0]?.dateIso);

  return (
    <div>
      <button
        onClick={() => {
          deleteAll();
        }}
      >
        Összes időpont törlése
      </button>
      <ul
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        {sortedData.map((data, i) => {
          return (
            <li key={i} style={{ display: "flex", flexDirection: "column" }}>
              {data.date}
              {slots.map((slot) => (
                <span>{slot.time}</span>
              ))}
              <button
                onClick={() => {
                  console.log(data._id);
                }}
              >
                törlés
              </button>
            </li>
          );
        })}
      </ul>
      {slotError && <p>a dátum folalt</p>}
      Kezdő nap
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setStartDay(localInput);
        }}
      >
        <input
          type="text"
          value={localInput}
          onChange={(e) => setLocalInput(e.target.value)}
        />
        <input type="submit" value="Küldés" />
      </form>
      <button
        onClick={() => {
          setStartDay(formattedLastDate);
        }}
      >
        {formattedLastDate}
      </button>
      <form
        action=""
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <input
          type="number"
          min={1}
          onChange={(e) => {
            setDays(e.target.value);
          }}
        />
        <input type="submit" />
      </form>
      {days.map((day, index) => (
        <p key={index}>{day}</p>
      ))}
      <button
        onClick={() => {
          mutate({ dates: days, slots: slots, dateIso: dateIso });
        }}
      >
        Létrehoz
      </button>
    </div>
  );
}

export default Booking;
