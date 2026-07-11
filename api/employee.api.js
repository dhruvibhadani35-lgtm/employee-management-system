async function addEmployee(employee) {
    return await api("/employees", "POST", employee);
}

async function getEmployees() {
    return await api("/employees");
}

async function getEmployee(id) {
    return await api("/employees/" + id);
}

async function deleteEmployee(id) {
    return await api("/employees/" + id, "DELETE");
}

async function updateEmployee(id, employee) {
    return await api("/employees/" + id, "PUT", employee);
}