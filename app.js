// ── Employee Data Store (will be replaced by MongoDB API) ──
let employees = [
 { id: 1, firstName: 'Rahul',  lastName: 'Sharma',
   email: 'rahul.sharma@company.com',
   department: 'Engineering', designation: 'Software Developer',
   status: 'Active' },
 { id: 2, firstName: 'Priya',  lastName: 'Mehta',
   email: 'priya.mehta@company.com',
   department: 'HR',          designation: 'HR Executive',
   status: 'Active' },
 { id: 3, firstName: 'Arjun',  lastName: 'Nair',
   email: 'arjun.nair@company.com',
   department: 'Finance',     designation: 'Finance Analyst',
   status: 'Inactive' },
 { id: 4, firstName: 'Sneha',  lastName: 'Patil',
   email: 'sneha.patil@company.com',
   department: 'Marketing',   designation: 'Marketing Lead',
   status: 'Active' },
];
 
let nextId = 5;
let editingId = null;
 
// ── Render Employee Table ───────────────────────────────
function renderTable(data = employees) {
 const tbody = document.getElementById('emp-table-body');
 tbody.innerHTML = '';
 
 if (data.length === 0) {
   tbody.innerHTML = `<tr><td colspan='7'
     style='text-align:center;color:#999'>No employees found.</td></tr>`;
   return;
 }
 
 data.forEach(emp => {
   const badgeClass = emp.status === 'Active' ? 'badge-active' : 'badge-inactive';
   tbody.innerHTML += `
     <tr>
       <td>${emp.id}</td>
       <td>${emp.firstName} ${emp.lastName}</td>
       <td>${emp.department}</td>
       <td>${emp.designation}</td>
       <td>${emp.email}</td>
       <td><span class='badge ${badgeClass}'>${emp.status}</span></td>
       <td>
         <button class='btn-primary' onclick='editEmployee(${emp.id})'>Edit</button>
         <button class='btn-danger btn-primary'
                 onclick='deleteEmployee(${emp.id})'>Delete</button>
       </td>
     </tr>`;
 });
}
 
// ── Update Dashboard Counters ───────────────────────────
function updateStats() {
 const depts = new Set(employees.map(e => e.department));
 document.getElementById('emp-count').textContent    = employees.length;
 document.getElementById('dept-count').textContent   = depts.size;
 document.getElementById('active-count').textContent =
   employees.filter(e => e.status === 'Active').length;
 document.getElementById('inactive-count').textContent =
   employees.filter(e => e.status === 'Inactive').length;
}
 
// ── Search Functionality ────────────────────────────────
function searchEmployees() {
 const query = document.getElementById('search-input').value.toLowerCase();
 const filtered = employees.filter(e =>
   `${e.firstName} ${e.lastName}`.toLowerCase().includes(query) ||
   e.department.toLowerCase().includes(query) ||
   e.email.toLowerCase().includes(query)
 );
 renderTable(filtered);
}
 
// ── Modal Controls ──────────────────────────────────────
function openModal(mode = 'add') {
 document.getElementById('emp-modal').classList.add('active');
 document.getElementById('modal-title').textContent =
   mode === 'add' ? 'Add New Employee' : 'Edit Employee';
}
 
function closeModal() {
 document.getElementById('emp-modal').classList.remove('active');
 document.getElementById('emp-form').reset();
 editingId = null;
}
 
// ── Form Submit Handler ─────────────────────────────────
function handleSubmit(event) {
 event.preventDefault();
 const empData = {
   firstName:   document.getElementById('first-name').value.trim(),
   lastName:    document.getElementById('last-name').value.trim(),
   email:       document.getElementById('email').value.trim(),
   department:  document.getElementById('department').value,
   designation: document.getElementById('designation').value.trim(),
   status:      document.getElementById('status').value
 };
 
 if (editingId !== null) {
   // Update existing employee
   const index = employees.findIndex(e => e.id === editingId);
   employees[index] = { id: editingId, ...empData };
 } else {
   // Add new employee
   employees.push({ id: nextId++, ...empData });
 }
 
 renderTable();
 updateStats();
 closeModal();
}
 
// ── Edit Employee ───────────────────────────────────────
function editEmployee(id) {
 const emp = employees.find(e => e.id === id);
 if (!emp) return;
 editingId = id;
 document.getElementById('first-name').value   = emp.firstName;
 document.getElementById('last-name').value    = emp.lastName;
 document.getElementById('email').value        = emp.email;
 document.getElementById('department').value   = emp.department;
 document.getElementById('designation').value  = emp.designation;
 document.getElementById('status').value       = emp.status;
 openModal('edit');
}
 
// ── Delete Employee ─────────────────────────────────────
function deleteEmployee(id) {
 if (confirm('Are you sure you want to remove this employee?')) {
   employees = employees.filter(e => e.id !== id);
   renderTable();
   updateStats();
 }
}
 
// ── Initialise on Page Load ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
 renderTable();
 updateStats();
});
