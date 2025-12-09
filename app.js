// ENUM for Roles
var Roles;
(function (Roles) {
    Roles["ADMIN"] = "Admin";
    Roles["USER"] = "User";
    Roles["MANAGER"] = "Manager";
})(Roles || (Roles = {}));
// MODEL CLASS for User
var User = /** @class */ (function () {
    function User(first, middle, last, email, phone, role, address, editing) {
        if (editing === void 0) { editing = false; }
        this.first = first;
        this.middle = middle;
        this.last = last;
        this.email = email;
        this.phone = phone;
        this.role = role;
        this.address = address;
        this.editing = editing;
    }
    return User;
}());
// JSON DATA STORED IN CODE
var userData = [
    new User("Amit", "K.", "Sharma", "amit@gmail.com", "9876543210", Roles.ADMIN, "Delhi"),
    new User("Rahul", "", "Verma", "rahul@gmail.com", "9988776655", Roles.USER, "Mumbai"),
    new User("Sana", "A.", "Khan", "sana@gmail.com", "8877665544", Roles.MANAGER, "Kolkata")
];
// Backup for Refresh
var originalData = JSON.parse(JSON.stringify(userData));
// MAIN CLASS IMPLEMENTING CRUD INTERFACE
var UserTable = /** @class */ (function () {
    function UserTable() {
        var _this = this;
        this.tableBody = document.getElementById("tableBody");
        this.buttonLoad = document.getElementById("loadBtn");
        this.buttonLoad.addEventListener("click", function () {
            _this.buttonLoad.innerText === "Load Data"
                ? _this.loadData()
                : _this.refreshData();
        });
    }
    // 1. LOAD DATA
    UserTable.prototype.loadData = function () {
        try {
            document.getElementById("userTable").style.display = "table";
            this.renderTable();
            this.buttonLoad.innerText = "Refresh Data";
        }
        catch (error) {
            console.error("Load Error:", error);
            alert("Failed to load data.");
        }
    };
    // 2. REFRESH DATA
    UserTable.prototype.refreshData = function () {
        try {
            userData = JSON.parse(JSON.stringify(originalData));
            this.renderTable();
        }
        catch (error) {
            console.error("Refresh Error:", error);
            alert("Unable to refresh data.");
        }
    };
    // 3. DELETE USER
    UserTable.prototype.deleteUser = function (index) {
        try {
            userData.splice(index, 1);
            this.renderTable();
        }
        catch (error) {
            console.error("Delete Error:", error);
            alert("Could not delete user.");
        }
    };
    // 4. EDIT USER
    UserTable.prototype.editUser = function (index) {
        try {
            userData[index].editing = true;
            this.renderTable();
        }
        catch (error) {
            console.error("Edit Error:", error);
            alert("Could not enter edit mode.");
        }
    };
    // 5. SAVE USER
    UserTable.prototype.saveUser = function (index) {
        try {
            var row = this.tableBody.rows[index];
            userData[index] = new User(row.cells[0].querySelector("input").value, row.cells[1].querySelector("input").value, row.cells[2].querySelector("input").value, row.cells[3].querySelector("input").value, row.cells[4].querySelector("input").value, row.cells[5].querySelector("select").value, row.cells[6].querySelector("input").value);
            userData[index].editing = false;
            this.renderTable();
        }
        catch (error) {
            console.error("Save Error:", error);
            alert("Could not save changes.");
        }
    };
    // 6. CANCEL EDIT
    UserTable.prototype.cancelEdit = function (index) {
        try {
            userData[index].editing = false;
            this.renderTable();
        }
        catch (error) {
            console.error("Cancel Error:", error);
            alert("Could not cancel edit.");
        }
    };
    // RENDER UI TABLE
    UserTable.prototype.renderTable = function () {
        var _this = this;
        this.tableBody.innerHTML = "";
        userData.forEach(function (user, index) {
            var row = "<tr>";
            if (user.editing) {
                // Editable Row
                row += "\n          <td><input value=\"".concat(user.first, "\"></td>\n          <td><input value=\"").concat(user.middle, "\"></td>\n          <td><input value=\"").concat(user.last, "\"></td>\n          <td><input value=\"").concat(user.email, "\"></td>\n          <td><input value=\"").concat(user.phone, "\"></td>\n          <td>\n            <select>\n              <option ").concat(user.role === Roles.ADMIN ? "selected" : "", ">Admin</option>\n              <option ").concat(user.role === Roles.USER ? "selected" : "", ">User</option>\n              <option ").concat(user.role === Roles.MANAGER ? "selected" : "", ">Manager</option>\n            </select>\n          </td>\n          <td><input value=\"").concat(user.address, "\"></td>\n          <td>\n            <button class=\"action-btn save-btn\" onclick=\"table.saveUser(").concat(index, ")\">Save</button>\n            <button class=\"action-btn cancel-btn\" onclick=\"table.cancelEdit(").concat(index, ")\">Cancel</button>\n          </td>\n        ");
            }
            else {
                // Normal Row
                row += "\n          <td>".concat(user.first, "</td>\n          <td>").concat(user.middle, "</td>\n          <td>").concat(user.last, "</td>\n          <td>").concat(user.email, "</td>\n          <td>").concat(user.phone, "</td>\n          <td>").concat(user.role, "</td>\n          <td>").concat(user.address, "</td>\n          <td>\n            <button class=\"action-btn edit-btn\" onclick=\"table.editUser(").concat(index, ")\">Edit</button>\n            <button class=\"action-btn delete-btn\" onclick=\"table.deleteUser(").concat(index, ")\">Delete</button>\n          </td>\n        ");
            }
            row += "</tr>";
            _this.tableBody.innerHTML += row;
        });
    };
    return UserTable;
}());
// GLOBAL INSTANCE
var table = new UserTable();
