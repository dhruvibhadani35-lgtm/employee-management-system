const form = document.getElementById("employeeForm");
const profilePhoto = document.getElementById("profilePhoto");
const previewImage = document.getElementById("previewImage");
const saveBtn = document.getElementById("saveBtn");
const formHeading = document.getElementById("formHeading");

// Parse edit ID from URL query parameters
const urlParams = new URLSearchParams(window.location.search);
const editId = urlParams.get("id");
let isEditMode = false;

document.addEventListener("DOMContentLoaded", () => {
    if (editId) {
        isEditMode = true;
        formHeading.textContent = "Edit Employee Details";
        saveBtn.textContent = "Update Details";
        loadEmployeeForEdit(editId);
    }
    setupRealtimeValidation();
});

// Photo Preview
profilePhoto.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            previewImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

async function loadEmployeeForEdit(id) {
    try {
        const employee = await getEmployee(id);
        if (employee) {
            // Populate form fields
            document.getElementById("firstName").value = employee.firstName || "";
            document.getElementById("middleName").value = employee.middleName || "";
            document.getElementById("lastName").value = employee.lastName || "";
            document.getElementById("email").value = employee.email || "";
            document.getElementById("mobile").value = employee.mobile || "";
            document.getElementById("alternateMobile").value = employee.alternateMobile || "";
            
            // Radio buttons for gender
            if (employee.gender) {
                const radio = document.querySelector(`input[name='gender'][value='${employee.gender}']`);
                if (radio) radio.checked = true;
            }

            document.getElementById("employeeId").value = employee.employeeId || "";
            document.getElementById("department").value = employee.department || "";
            document.getElementById("designation").value = employee.designation || "";
            document.getElementById("joiningDate").value = employee.joiningDate || "";
            document.getElementById("dob").value = employee.birthDate || "";
            document.getElementById("blood").value = employee.bloodGroup || "";
            document.getElementById("marital").value = employee.maritalStatus || "";
            document.getElementById("salary").value = employee.salary || "";
            document.getElementById("address").value = employee.address || "";
            document.getElementById("city").value = employee.city || "";
            document.getElementById("state").value = employee.state || "";
            document.getElementById("pincode").value = employee.pincode || "";
            
            if (employee.photo) {
                previewImage.src = employee.photo;
            }

            // Skills checkboxes
            if (employee.skills && Array.isArray(employee.skills)) {
                document.querySelectorAll("input[name='skills']").forEach(checkbox => {
                    checkbox.checked = employee.skills.includes(checkbox.value);
                });
            }

            document.getElementById("qualification").value = employee.qualification || "";
            document.getElementById("experience").value = employee.experience || "";
            document.getElementById("employment").value = employee.employmentType || "Full Time";
        }
    } catch (error) {
        console.error("Error loading employee data:", error);
        alert("Failed to load employee details.");
    }
}

function setError(inputElement, errorElement, message) {
    if (inputElement) {
        inputElement.classList.add("input-error");
        inputElement.classList.remove("input-success");
    }
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function setSuccess(inputElement, errorElement) {
    if (inputElement) {
        inputElement.classList.remove("input-error");
        inputElement.classList.add("input-success");
    }
    if (errorElement) {
        errorElement.textContent = "";
    }
}

function validateForm() {
    let isValid = true;

    // Reset styles and error messages
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });
    document.querySelectorAll("input, select, textarea").forEach(input => {
        input.classList.remove("input-error");
        input.classList.remove("input-success");
    });

    // 1. First Name
    const firstName = document.getElementById("firstName");
    const firstNameError = document.getElementById("firstNameError");
    if (firstName.value.trim() === "") {
        setError(firstName, firstNameError, "First Name is required");
        isValid = false;
    } else {
        setSuccess(firstName, firstNameError);
    }

    // 2. Last Name
    const lastName = document.getElementById("lastName");
    const lastNameError = document.getElementById("lastNameError");
    if (lastName.value.trim() === "") {
        setError(lastName, lastNameError, "Last Name is required");
        isValid = false;
    } else {
        setSuccess(lastName, lastNameError);
    }

    // 3. Email
    const email = document.getElementById("email");
    const emailError = document.getElementById("emailError");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/i;
    if (email.value.trim() === "") {
        setError(email, emailError, "Email is required");
        isValid = false;
    } else if (!email.value.trim().match(emailPattern)) {
        setError(email, emailError, "Invalid Email Address");
        isValid = false;
    } else {
        setSuccess(email, emailError);
    }

    // 4. Mobile
    const mobile = document.getElementById("mobile");
    const mobileError = document.getElementById("mobileError");
    if (mobile.value.trim() === "") {
        setError(mobile, mobileError, "Mobile Number is required");
        isValid = false;
    } else if (mobile.value.trim().length !== 10 || isNaN(mobile.value.trim())) {
        setError(mobile, mobileError, "Mobile Number must be 10 digits");
        isValid = false;
    } else {
        setSuccess(mobile, mobileError);
    }

    // 5. Gender
    const genderChecked = document.querySelector("input[name='gender']:checked");
    const genderError = document.getElementById("genderError");
    if (!genderChecked) {
        setError(null, genderError, "Please select Gender");
        isValid = false;
    } else {
        setError(null, genderError, "");
    }

    // 6. Employee ID
    const employeeId = document.getElementById("employeeId");
    const employeeIdError = document.getElementById("employeeIdError");
    if (employeeId.value.trim() === "") {
        setError(employeeId, employeeIdError, "Employee ID is required");
        isValid = false;
    } else {
        setSuccess(employeeId, employeeIdError);
    }

    // 7. Department
    const department = document.getElementById("department");
    const departmentError = document.getElementById("departmentError");
    if (department.value === "") {
        setError(department, departmentError, "Please select Department");
        isValid = false;
    } else {
        setSuccess(department, departmentError);
    }

    // 8. Designation
    const designation = document.getElementById("designation");
    const designationError = document.getElementById("designationError");
    if (designation.value.trim() === "") {
        setError(designation, designationError, "Designation is required");
        isValid = false;
    } else {
        setSuccess(designation, designationError);
    }

    // 9. Joining Date
    const joiningDate = document.getElementById("joiningDate");
    const joiningDateError = document.getElementById("joiningDateError");
    if (joiningDate.value === "") {
        setError(joiningDate, joiningDateError, "Joining Date is required");
        isValid = false;
    } else {
        setSuccess(joiningDate, joiningDateError);
    }

    // 10. Birth Date
    const dob = document.getElementById("dob");
    const dobError = document.getElementById("dobError");
    if (dob.value === "") {
        setError(dob, dobError, "Birth Date is required");
        isValid = false;
    } else {
        setSuccess(dob, dobError);
    }

    // 11. Salary
    const salary = document.getElementById("salary");
    const salaryError = document.getElementById("salaryError");
    if (salary.value.trim() === "") {
        setError(salary, salaryError, "Salary is required");
        isValid = false;
    } else if (Number(salary.value.trim()) <= 0 || isNaN(salary.value.trim())) {
        setError(salary, salaryError, "Invalid Salary amount");
        isValid = false;
    } else {
        setSuccess(salary, salaryError);
    }

    // 12. Address
    const address = document.getElementById("address");
    const addressError = document.getElementById("addressError");
    if (address.value.trim() === "") {
        setError(address, addressError, "Address is required");
        isValid = false;
    } else {
        setSuccess(address, addressError);
    }

    // 13. City
    const city = document.getElementById("city");
    const cityError = document.getElementById("cityError");
    if (city.value.trim() === "") {
        setError(city, cityError, "City is required");
        isValid = false;
    } else {
        setSuccess(city, cityError);
    }

    // 14. State
    const state = document.getElementById("state");
    const stateError = document.getElementById("stateError");
    if (state.value.trim() === "") {
        setError(state, stateError, "State is required");
        isValid = false;
    } else {
        setSuccess(state, stateError);
    }

    // 15. Pincode
    const pincode = document.getElementById("pincode");
    const pincodeError = document.getElementById("pincodeError");
    if (pincode.value.trim() === "") {
        setError(pincode, pincodeError, "Pincode is required");
        isValid = false;
    } else if (pincode.value.trim().length !== 6 || isNaN(pincode.value.trim())) {
        setError(pincode, pincodeError, "Pincode must be exactly 6 digits");
        isValid = false;
    } else {
        setSuccess(pincode, pincodeError);
    }

    return isValid;
}

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!validateForm()) {
        console.log("Validation Failed");
        return;
    }

    // Collect skills
    const skills = [];
    document.querySelectorAll("input[name='skills']:checked").forEach(checkbox => {
        skills.push(checkbox.value);
    });

    const employee = {
        firstName: document.getElementById("firstName").value.trim(),
        middleName: document.getElementById("middleName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        alternateMobile: document.getElementById("alternateMobile").value.trim(),
        gender: document.querySelector("input[name='gender']:checked")?.value || "",
        employeeId: document.getElementById("employeeId").value.trim(),
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value.trim(),
        joiningDate: document.getElementById("joiningDate").value,
        birthDate: document.getElementById("dob").value,
        bloodGroup: document.getElementById("blood").value,
        maritalStatus: document.getElementById("marital").value,
        salary: document.getElementById("salary").value,
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value.trim(),
        pincode: document.getElementById("pincode").value.trim(),
        photo: previewImage.src,
        qualification: document.getElementById("qualification").value,
        experience: document.getElementById("experience").value.trim(),
        skills: skills,
        employmentType: document.getElementById("employment").value
    };

    try {
        if (isEditMode) {
            await updateEmployee(editId, employee);
            alert("Employee Details Updated Successfully");
        } else {
            await addEmployee(employee);
            alert("Employee Registered Successfully");
        }
        // Redirect to employee directory list
        window.location.href = "view.html";
    } catch (error) {
        console.error("Error saving employee details:", error);
        alert("Failed to save employee data. Please try again.");
    }
});

function setupRealtimeValidation() {
    const inputs = [
        { id: "firstName", errorId: "firstNameError", validator: val => val.trim() !== "" ? "" : "First Name is required" },
        { id: "lastName", errorId: "lastNameError", validator: val => val.trim() !== "" ? "" : "Last Name is required" },
        { id: "email", errorId: "emailError", validator: val => {
            if (val.trim() === "") return "Email is required";
            if (!val.trim().match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/i)) return "Invalid Email Address";
            return "";
        }},
        { id: "mobile", errorId: "mobileError", validator: val => {
            if (val.trim() === "") return "Mobile Number is required";
            if (val.trim().length !== 10 || isNaN(val.trim())) return "Mobile Number must be 10 digits";
            return "";
        }},
        { id: "employeeId", errorId: "employeeIdError", validator: val => val.trim() !== "" ? "" : "Employee ID is required" },
        { id: "department", errorId: "departmentError", validator: val => val !== "" ? "" : "Please select Department" },
        { id: "designation", errorId: "designationError", validator: val => val.trim() !== "" ? "" : "Designation is required" },
        { id: "joiningDate", errorId: "joiningDateError", validator: val => val !== "" ? "" : "Joining Date is required" },
        { id: "dob", errorId: "dobError", validator: val => val !== "" ? "" : "Birth Date is required" },
        { id: "salary", errorId: "salaryError", validator: val => {
            if (val.trim() === "") return "Salary is required";
            if (Number(val.trim()) <= 0 || isNaN(val.trim())) return "Invalid Salary amount";
            return "";
        }},
        { id: "address", errorId: "addressError", validator: val => val.trim() !== "" ? "" : "Address is required" },
        { id: "city", errorId: "cityError", validator: val => val.trim() !== "" ? "" : "City is required" },
        { id: "state", errorId: "stateError", validator: val => val.trim() !== "" ? "" : "State is required" },
        { id: "pincode", errorId: "pincodeError", validator: val => {
            if (val.trim() === "") return "Pincode is required";
            if (val.trim().length !== 6 || isNaN(val.trim())) return "Pincode must be exactly 6 digits";
            return "";
        }}
    ];

    inputs.forEach(item => {
        const element = document.getElementById(item.id);
        const errorElement = document.getElementById(item.errorId);
        if (element && errorElement) {
            // Validate on blur
            element.addEventListener("blur", () => {
                const message = item.validator(element.value);
                if (message) {
                    setError(element, errorElement, message);
                } else {
                    setSuccess(element, errorElement);
                }
            });
            // Clear error on input/change
            element.addEventListener("input", () => {
                const message = item.validator(element.value);
                if (!message) {
                    setSuccess(element, errorElement);
                }
            });
            if (element.tagName === "SELECT") {
                element.addEventListener("change", () => {
                    const message = item.validator(element.value);
                    if (!message) {
                        setSuccess(element, errorElement);
                    }
                });
            }
        }
    });

    // Special listener for radio buttons
    const genders = document.querySelectorAll("input[name='gender']");
    const genderError = document.getElementById("genderError");
    genders.forEach(radio => {
        radio.addEventListener("change", () => {
            if (document.querySelector("input[name='gender']:checked")) {
                setError(null, genderError, "");
            }
        });
    });
}