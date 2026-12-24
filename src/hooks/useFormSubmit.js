import { useState } from "react";
import { formEndpoint } from "../data/forms";

export default function useFormSubmit() {
  const [status, setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!formEndpoint) return setStatus("error");
    setStatus("sending");

    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, submit };
}
