var Roles;
(function (Roles) {
    Roles["ADMIN"] = "Admin";
    Roles["USER"] = "User";
    Roles["MANAGER"] = "Manager";
})(Roles || (Roles = {}));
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
var userData = [
    new User("Amit", "K", "Sharma", "amit@gmail.com", "9876543210", Roles.ADMIN, "Delhi"),
    new User("Rahul", "P", "Verma", "rahul@gmail.com", "9988776655", Roles.USER, "Mumbai"),
    new User("Sana", "N", "Khan", "sana@gmail.com", "8877665544", Roles.MANAGER, "Kolkata"),
];
function validateUser(user) {
    if (!user.first)
        return "First name is required";
    if (!user.last)
        return "Last name is required";
    if (!user.email || user.email.indexOf("@") === -1) {
        return "Invalid email";
    }
    if (!user.phone || user.phone.length !== 10) {
        return "Phone number must be 10 digits";
    }
    if (!user.address)
        return "Address is required";
    return null;
}
var UserStore = /** @class */ (function () {
    function UserStore(initialData) {
        this.users = JSON.parse(JSON.stringify(initialData));
        this.original = JSON.parse(JSON.stringify(initialData));
    }
    UserStore.prototype.getAll = function () {
        return this.users;
    };
    UserStore.prototype.reset = function () {
        this.users = JSON.parse(JSON.stringify(this.original));
    };
    UserStore.prototype.delete = function (index) {
        this.users.splice(index, 1);
    };
    UserStore.prototype.setEditing = function (index, value) {
        this.users[index].editing = value;
    };
    UserStore.prototype.update = function (index, user) {
        this.users[index] = user;
    };
    return UserStore;
}());
var UserTable = /** @class */ (function () {
    function UserTable(store) {
        var _this = this;
        this.store = store;
        this.tableBody = document.getElementById("tableBody");
        this.buttonLoad = document.getElementById("loadBtn");
        this.buttonLoad.addEventListener("click", function () {
            _this.buttonLoad.innerText === "Load Data"
                ? _this.loadData()
                : _this.refreshData();
        });
    }
    UserTable.prototype.loadData = function () {
        document.getElementById("userTable").style.display = "table";
        this.renderTable();
        this.buttonLoad.innerText = "Refresh Data";
    };
    UserTable.prototype.refreshData = function () {
        this.store.reset();
        this.renderTable();
    };
    UserTable.prototype.deleteUser = function (index) {
        this.store.delete(index);
        this.renderTable();
    };
    UserTable.prototype.editUser = function (index) {
        this.store.setEditing(index, true);
        this.renderTable();
    };
    UserTable.prototype.saveUser = function (index) {
        var row = this.tableBody.rows[index];
        var updatedUser = new User(row.cells[0].querySelector("input").value, row.cells[1].querySelector("input").value, row.cells[2].querySelector("input").value, row.cells[3].querySelector("input").value, row.cells[4].querySelector("input").value, row.cells[5].querySelector("select").value, row.cells[6].querySelector("input").value);
        var error = validateUser(updatedUser);
        if (error) {
            alert(error);
            return;
        }
        updatedUser.editing = false;
        this.store.update(index, updatedUser);
        this.renderTable();
    };
    UserTable.prototype.cancelEdit = function (index) {
        this.store.setEditing(index, false);
        this.renderTable();
    };
    UserTable.prototype.renderTable = function () {
        var _this = this;
        this.tableBody.innerHTML = "";
        this.store.getAll().forEach(function (user, index) {
            var row = "<tr>";
            if (user.editing) {
                row += "\n          <td><input value=\"".concat(user.first, "\"></td>\n          <td><input value=\"").concat(user.middle, "\"></td>\n          <td><input value=\"").concat(user.last, "\"></td>\n          <td><input value=\"").concat(user.email, "\"></td>\n          <td><input value=\"").concat(user.phone, "\"></td>\n          <td>\n            <select>\n              <option ").concat(user.role === Roles.ADMIN ? "selected" : "", ">Admin</option>\n              <option ").concat(user.role === Roles.USER ? "selected" : "", ">User</option>\n              <option ").concat(user.role === Roles.MANAGER ? "selected" : "", ">Manager</option>\n            </select>\n          </td>\n          <td><input value=\"").concat(user.address, "\"></td>\n          <td>\n            <button onclick=\"table.saveUser(").concat(index, ")\">Save</button>\n            <button onclick=\"table.cancelEdit(").concat(index, ")\">Cancel</button>\n          </td>\n        ");
            }
            else {
                row += "\n          <td>".concat(user.first, "</td>\n          <td>").concat(user.middle, "</td>\n          <td>").concat(user.last, "</td>\n          <td>").concat(user.email, "</td>\n          <td>").concat(user.phone, "</td>\n          <td>").concat(user.role, "</td>\n          <td>").concat(user.address, "</td>\n          <td>\n            <button onclick=\"table.editUser(").concat(index, ")\">Edit</button>\n            <button onclick=\"table.deleteUser(").concat(index, ")\">Delete</button>\n          </td>\n        ");
            }
            row += "</tr>";
            _this.tableBody.innerHTML += row;
        });
    };
    return UserTable;
}());
var store = new UserStore(userData);
var table = new UserTable(store);
