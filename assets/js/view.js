console.log("view.js loaded");

let selectedEmployeeId = null;

const tbody = document.getElementById("employeeBody");

document.addEventListener("DOMContentLoaded", () => {
    loadEmployees();
});

async function loadEmployees() {
    try {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted);">Loading employees...</td></tr>`;
        
        const employees = await getEmployees();
        console.log("Fetched employees:", employees);

        tbody.innerHTML = "";

        if (!employees || employees.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted);">No employees found.</td></tr>`;
            return;
        }

        employees.forEach(employee => {
            const tr = document.createElement("tr");
            tr.setAttribute("data-id", employee.id);

            const middleNameStr = employee.middleName ? employee.middleName + ' ' : '';
            const fullName = `${employee.firstName} ${middleNameStr}${employee.lastName}`;
            const photoUrl = employee.photo || 'https://placehold.co/120x120?text=Photo';

            tr.innerHTML = `
                <td>
                    <img src="${photoUrl}" alt="${fullName}'s Photo">
                </td>
                <td>${employee.employeeId || '-'}</td>
                <td style="font-weight: 600;">${fullName}</td>
                <td>${employee.department || '-'}</td>
                <td>${employee.designation || '-'}</td>
                <td>${employee.mobile || '-'}</td>
                <td>${employee.email || '-'}</td>
            `;

            // Actions Cell
            const actionsTd = document.createElement("td");
            actionsTd.innerHTML = `
                <div class="action-buttons">
                    <button class="btn-action edit-btn" title="Edit">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"></path></svg>
                        Edit
                    </button>
                    <button class="btn-action delete-btn" title="Delete">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        Delete
                    </button>
                </div>
            `;
            tr.appendChild(actionsTd);

            // Bind inline action events
            actionsTd.querySelector(".edit-btn").addEventListener("click", (e) => {
                e.stopPropagation();
                window.location.href = "index.html?id=" + employee.id;
            });

            actionsTd.querySelector(".delete-btn").addEventListener("click", async (e) => {
                e.stopPropagation();
                if (confirm(`Are you sure you want to delete employee: ${fullName}?`)) {
                    try {
                        await deleteEmployee(employee.id);
                        alert("Employee deleted successfully");
                        loadEmployees();
                    } catch (error) {
                        console.error("Error deleting employee:", error);
                        alert("Failed to delete employee");
                    }
                }
            });

            // Row selection logic (optional/visual only)
            tr.addEventListener("click", () => {
                document.querySelectorAll("#employeeTable tbody tr").forEach(row => {
                    row.classList.remove("selected");
                });
                tr.classList.add("selected");
                selectedEmployeeId = employee.id;
            });

            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error("Error loading employees:", error);
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--danger);">Failed to load employees from server.</td></tr>`;
    }
}