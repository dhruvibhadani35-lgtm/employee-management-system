const LOCAL_STORAGE_KEY = "employee_directory_data";

function getLocalEmployees() {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveLocalEmployees(employees) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(employees));
}

async function api(url, method = "GET", data = null) {
    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(BASE_URL + url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        
        // Sync API changes to LocalStorage for offline resilience
        try {
            if (url === "/employees") {
                if (method === "GET") {
                    saveLocalEmployees(result);
                } else if (method === "POST") {
                    const local = getLocalEmployees();
                    if (!local.some(e => String(e.id) === String(result.id))) {
                        local.push(result);
                        saveLocalEmployees(local);
                    }
                }
            } else if (url.startsWith("/employees/")) {
                const id = url.split("/")[2];
                const local = getLocalEmployees();
                if (method === "PUT") {
                    const idx = local.findIndex(e => String(e.id) === String(id));
                    if (idx !== -1) {
                        local[idx] = { ...local[idx], ...data, id: id };
                        saveLocalEmployees(local);
                    }
                } else if (method === "DELETE") {
                    const filtered = local.filter(e => String(e.id) !== String(id));
                    saveLocalEmployees(filtered);
                }
            }
        } catch (storageError) {
            console.warn("Storage sync failed:", storageError);
        }

        return result;
    } catch (fetchError) {
        console.warn("API request failed, falling back to LocalStorage:", fetchError);
        
        // Offline / fallback mode
        if (url === "/employees") {
            if (method === "GET") {
                return getLocalEmployees();
            } else if (method === "POST") {
                const employees = getLocalEmployees();
                const newId = "local_" + Math.random().toString(36).substr(2, 9);
                const newEmployee = { 
                    ...data, 
                    id: newId
                };
                employees.push(newEmployee);
                saveLocalEmployees(employees);
                return newEmployee;
            }
        } else if (url.startsWith("/employees/")) {
            const id = url.split("/")[2];
            const employees = getLocalEmployees();
            
            if (method === "GET") {
                const emp = employees.find(e => String(e.id) === String(id));
                if (emp) return emp;
                throw new Error("Employee not found in LocalStorage");
            } else if (method === "PUT") {
                const idx = employees.findIndex(e => String(e.id) === String(id));
                if (idx !== -1) {
                    employees[idx] = { ...employees[idx], ...data, id: id };
                    saveLocalEmployees(employees);
                    return employees[idx];
                }
                throw new Error("Employee not found in LocalStorage");
            } else if (method === "DELETE") {
                const filtered = employees.filter(e => String(e.id) !== String(id));
                saveLocalEmployees(filtered);
                return { success: true };
            }
        }
        throw fetchError;
    }
}