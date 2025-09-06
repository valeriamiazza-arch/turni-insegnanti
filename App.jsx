import { useState } from "react";

export default function App() {
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Insegnante 1" },
    { id: 2, name: "Insegnante 2" },
    { id: 3, name: "Insegnante 3" },
    { id: 4, name: "Insegnante 4" },
  ]);

  const [schedules, setSchedules] = useState({
    classA: [
      { id: 1, teacherId: 1, start: "08:00", end: "13:00" },
      { id: 2, teacherId: 2, start: "11:00", end: "16:30" },
    ],
    classB: [
      { id: 3, teacherId: 3, start: "08:00", end: "13:00" },
      { id: 4, teacherId: 4, start: "11:00", end: "16:30" },
    ],
  });

  const [absences, setAbsences] = useState([]);

  const [newTeacher, setNewTeacher] = useState("");

  function addTeacher() {
    if (newTeacher.trim() === "") return;
    const newId = teachers.length + 1;
    setTeachers([...teachers, { id: newId, name: newTeacher }]);
    setNewTeacher("");
  }

  function addAbsence(teacherId, date, start, end) {
    setAbsences([
      ...absences,
      { id: absences.length + 1, teacherId, date, start, end },
    ]);
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Gestione Turni Insegnanti</h1>

      {/* Aggiungi insegnante */}
      <div className="p-4 border rounded-lg">
        <h2 className="font-semibold mb-2">Aggiungi insegnante</h2>
        <input
          type="text"
          value={newTeacher}
          onChange={(e) => setNewTeacher(e.target.value)}
          placeholder="Nome insegnante"
          className="border p-2 rounded mr-2"
        />
        <button
          onClick={addTeacher}
          className="bg-blue-500 text-white px-3 py-2 rounded"
        >
          Aggiungi
        </button>
      </div>

      {/* Turni */}
      <div className="grid grid-cols-2 gap-6">
        {Object.entries(schedules).map(([className, shifts]) => (
          <div key={className} className="p-4 border rounded-lg">
            <h2 className="font-semibold mb-2">Classe {className}</h2>
            {shifts.map((shift) => (
              <div key={shift.id} className="mb-2">
                {teachers.find((t) => t.id === shift.teacherId)?.name ||
                  "???"}{" "}
                → {shift.start} - {shift.end}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Assenze */}
      <div className="p-4 border rounded-lg">
        <h2 className="font-semibold mb-2">Gestione assenze</h2>
        <AbsenceForm teachers={teachers} onAddAbsence={addAbsence} />
        <ul className="mt-4 list-disc pl-5">
          {absences.map((a) => (
            <li key={a.id}>
              {a.date}:{" "}
              {teachers.find((t) => t.id === a.teacherId)?.name || "???"}{" "}
              assente ({a.start} - {a.end})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AbsenceForm({ teachers, onAddAbsence }) {
  const [teacherId, setTeacherId] = useState("");
  const [date, setDate] = useState("");
  const [start, setStart] = useState("08:00");
  const [end, setEnd] = useState("16:30");

  function handleSubmit(e) {
    e.preventDefault();
    if (!teacherId || !date) return;
    onAddAbsence(parseInt(teacherId), date, start, end);
    setTeacherId("");
    setDate("");
    setStart("08:00");
    setEnd("16:30");
  }

  return (
    <form onSubmit={handleSubmit} className="space-x-2">
      <select
        value={teacherId}
        onChange={(e) => setTeacherId(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">Seleziona insegnante</option>
        {teachers.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="time"
        value={start}
        onChange={(e) => setStart(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="time"
        value={end}
        onChange={(e) => setEnd(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-3 py-2 rounded"
      >
        Aggiungi assenza
      </button>
    </form>
  );
}
