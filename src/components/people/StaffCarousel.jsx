import { useState } from "react";
import { staff } from "../../data/staff";

export default function StaffCarousel() {
  const [active, setActive] = useState(staff[0]?.id);

  return (
    <div className="staff">
      {staff.map((s) => (
        <button
          type="button"
          key={s.id}
          className={s.id === active ? "open" : ""}
          style={s.photo ? { backgroundImage: `url(${s.photo})` } : undefined}
          onClick={() => setActive(s.id)}
          aria-pressed={s.id === active}
        >
          <strong>{s.name}</strong>
          <span>{s.role}</span>
        </button>
      ))}
    </div>
  );
}
