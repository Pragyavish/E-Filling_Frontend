import React, { useState } from "react";


export default function App() {
  const [role, setRole] = useState("user"); // user | admin | subadmin | employee
  const [route, setRoute] = useState("home");
  const [selectedForm, setSelectedForm] = useState(null);
  const [requests, setRequests] = useState(sampleRequests);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <TopNav role={role} setRole={setRole} setRoute={setRoute} />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-3">
            <SideMenu route={route} setRoute={setRoute} role={role} />
            <RoleCard role={role} setRole={setRole} />
          </aside>

          <main className="col-span-12 md:col-span-9">
            {route === "home" && (
              <div>
                <h1 className="text-2xl font-semibold mb-4">Welcome to FillIt (Frontend UI)</h1>
                <p className="mb-6">A demo UI built with React + Tailwind. Use the side menu to explore pages.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DashboardCard title="Your Requests" value={requests.length} />
                  <DashboardCard title="Pending" value={requests.filter(r => r.status === 'New').length} />
                </div>
              </div>
            )}

            {route === "forms" && (
              <FormSearch
                onOpen={(form) => { setSelectedForm(form); setRoute("formDetails"); }}
              />
            )}

            {route === "formDetails" && selectedForm && (
              <FormDetails form={selectedForm} onRequest={() => {
                // create a new request demo
                const newReq = {
                  id: Date.now(),
                  user: "Demo User",
                  formId: selectedForm.id,
                  formTitle: selectedForm.title,
                  slot: null,
                  status: "New",
                };
                setRequests([newReq, ...requests]);
                setRoute("requests");
              }} />
            )}

            {route === "upload" && (
              <DocumentUpload />
            )}

            {route === "slot" && (
              <SlotBooking onBook={(slot) => {
                alert(`Booked slot: ${slot.date} ${slot.time}`);
              }} />
            )}

            {route === "requests" && (
              <RequestsList requests={requests} onUpdate={(id, patch) => {
                setRequests(requests.map(r => r.id === id ? {...r, ...patch} : r));
              }} />
            )}

            {route === "admin" && role !== 'user' && (
              <AdminPanel requests={requests} setRequests={setRequests} />
            )}

          </main>
        </div>
      </div>
    </div>
  );
}

// ---------- Sample Data ----------
const sampleForms = [
  { id: 1, title: "UPSC Application", fees: "1000", dates: "01 Nov - 30 Nov", required: ["ID Proof", "Photo", "Signature"] },
  { id: 2, title: "NEET Application", fees: "800", dates: "05 Nov - 25 Nov", required: ["10th Marksheet", "Photo"] },
  { id: 3, title: "SSC GD", fees: "500", dates: "10 Nov - 20 Nov", required: ["ID Proof"] },
];

const sampleRequests = [
  { id: 101, user: "Rahul", formId: 1, formTitle: "UPSC Application", slot: "2025-12-05", status: "In-Progress" },
  { id: 102, user: "Asha", formId: 2, formTitle: "NEET Application", slot: null, status: "New" },
];

// ---------- UI Components ----------
function TopNav({ role, setRole, setRoute }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-indigo-600 font-bold text-lg">FillIt</div>
          <nav className="hidden md:flex gap-3 text-sm text-gray-600">
            <button onClick={()=>setRoute('home')} className="px-3 py-2 rounded hover:bg-gray-100">Home</button>
            <button onClick={()=>setRoute('forms')} className="px-3 py-2 rounded hover:bg-gray-100">Forms</button>
            <button onClick={()=>setRoute('upload')} className="px-3 py-2 rounded hover:bg-gray-100">Upload</button>
            <button onClick={()=>setRoute('slot')} className="px-3 py-2 rounded hover:bg-gray-100">Slot Booking</button>
            <button onClick={()=>setRoute('requests')} className="px-3 py-2 rounded hover:bg-gray-100">Requests</button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-600">Role:</div>
          <select value={role} onChange={(e)=>setRole(e.target.value)} className="border rounded px-2 py-1 text-sm">
            <option value="user">User</option>
            <option value="employee">Employee</option>
            <option value="subadmin">SubAdmin</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </header>
  );
}

function SideMenu({ route, setRoute, role }){
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
      <ul className="space-y-2 text-sm">
        <li><button onClick={()=>setRoute('home')} className={`w-full text-left px-3 py-2 rounded ${route==='home' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}>Home</button></li>
        <li><button onClick={()=>setRoute('forms')} className={`w-full text-left px-3 py-2 rounded ${route==='forms' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}>Search Forms</button></li>
        <li><button onClick={()=>setRoute('upload')} className={`w-full text-left px-3 py-2 rounded ${route==='upload' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}>Upload Documents</button></li>
        <li><button onClick={()=>setRoute('slot')} className={`w-full text-left px-3 py-2 rounded ${route==='slot' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}>Slot Booking</button></li>
        <li><button onClick={()=>setRoute('requests')} className={`w-full text-left px-3 py-2 rounded ${route==='requests' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}>My Requests</button></li>
        {role !== 'user' && (<li><button onClick={()=>setRoute('admin')} className={`w-full text-left px-3 py-2 rounded ${route==='admin' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50'}`}>Admin Panel</button></li>)}
      </ul>
    </div>
  );
}

function RoleCard({ role, setRole }){
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="text-xs text-gray-500">Current role</div>
      <div className="mt-2 font-medium">{role.charAt(0).toUpperCase()+role.slice(1)}</div>
      <div className="mt-3 text-xs text-gray-600">(Use the top-right selector to switch roles for UI testing)</div>
    </div>
  );
}

function DashboardCard({ title, value }){
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
    </div>
  );
}

function FormSearch({ onOpen }){
  const [q, setQ] = useState("");
  const filtered = sampleForms.filter(f => f.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <input value={q} onChange={(e)=>setQ(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder="Search forms e.g. UPSC, NEET" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(f => (
          <div key={f.id} className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold">{f.title}</div>
                <div className="text-xs text-gray-500 mt-1">Dates: {f.dates} • Fees: {f.fees}</div>
                <div className="text-xs text-gray-600 mt-2">Required: {f.required.join(', ')}</div>
              </div>
              <div>
                <button onClick={()=>onOpen(f)} className="bg-indigo-600 text-white px-3 py-1 rounded">Open</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormDetails({ form, onRequest }){
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{form.title}</h2>
          <div className="text-sm text-gray-500">Dates: {form.dates} • Fees: {form.fees}</div>
        </div>
        <div>
          <button onClick={onRequest} className="bg-green-600 text-white px-4 py-2 rounded">Request Form Filling</button>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-medium">Required Documents</h3>
        <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
          {form.required.map((d, i) => <li key={i}>{d}</li>)}
        </ul>

        <div className="mt-4 text-sm text-gray-600">Instructions: Please upload valid documents and choose a suitable slot for form filling.</div>
      </div>
    </div>
  );
}

function DocumentUpload(){
  const [files, setFiles] = useState([]);

  function handleFile(e){
    const f = Array.from(e.target.files).slice(0,5);
    setFiles(f.map(file => ({ name: file.name, size: file.size })));
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold mb-2">Upload Documents</h3>
      <p className="text-sm text-gray-500 mb-4">Drag and drop or select files (max 5)</p>

      <label className="flex items-center justify-center border-2 border-dashed border-gray-200 rounded p-6 cursor-pointer">
        <input type="file" multiple onChange={handleFile} className="hidden" />
        <div className="text-center">
          <div className="text-sm">Drop files here or click to browse</div>
        </div>
      </label>

      <div className="mt-4">
        {files.length === 0 && <div className="text-sm text-gray-500">No files uploaded</div>}
        {files.map((f, i) => (
          <div key={i} className="flex items-center justify-between border rounded p-2 mt-2">
            <div className="text-sm">{f.name}</div>
            <div className="text-xs text-gray-500">{Math.round(f.size/1024)} KB</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlotBooking({ onBook }){
  const available = [
    { date: '2025-12-01', time: '10:00 AM' },
    { date: '2025-12-02', time: '02:00 PM' },
    { date: '2025-12-05', time: '11:00 AM' },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold mb-2">Slot Booking</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
        {available.map((s, i) => (
          <div key={i} className="border rounded p-3 flex flex-col">
            <div className="font-medium">{s.date}</div>
            <div className="text-sm text-gray-500">{s.time}</div>
            <div className="mt-3">
              <button onClick={()=>onBook(s)} className="bg-indigo-600 text-white px-3 py-1 rounded">Book</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RequestsList({ requests, onUpdate }){
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold mb-4">My Requests</h3>
      <div className="space-y-3">
        {requests.map(r => (
          <div key={r.id} className="border rounded p-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{r.formTitle}</div>
              <div className="text-sm text-gray-500">User: {r.user} • Slot: {r.slot || 'Not chosen'}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className={`px-3 py-1 rounded text-xs ${r.status === 'Completed' ? 'bg-green-50 text-green-700' : r.status === 'In-Progress' ? 'bg-yellow-50 text-yellow-700' : 'bg-gray-50 text-gray-700'}`}>{r.status}</div>
              <button onClick={()=>onUpdate(r.id, { status: 'In-Progress' })} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">Mark In-Progress</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminPanel({ requests, setRequests }){
  function assignToSubadmin(id){
    setRequests(requests.map(r => r.id === id ? {...r, status: 'Assigned'} : r));
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold mb-4">Admin Panel (UI)</h3>
      <div className="text-sm text-gray-600 mb-4">Quick actions for demo purposes</div>
      <div className="space-y-3">
        {requests.map(r => (
          <div key={r.id} className="flex items-center justify-between border rounded p-3">
            <div>
              <div className="font-medium">{r.formTitle}</div>
              <div className="text-xs text-gray-500">{r.user}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>assignToSubadmin(r.id)} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">Assign</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

