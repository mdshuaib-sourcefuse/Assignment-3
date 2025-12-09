
// ENUM for Roles
enum Roles {
  ADMIN = "Admin",
  USER = "User",
  MANAGER = "Manager"
}

// MODEL CLASS for User
class User {
  constructor(
    public first: string,
    public middle: string,
    public last: string,
    public email: string,
    public phone: string,
    public role: Roles,
    public address: string,
    public editing: boolean = false
  ) {}
}

// CRUD INTERFACE

interface IUserCRUD {
  loadData(): void;
  refreshData(): void;
  deleteUser(index: number): void;
  editUser(index: number): void;
  saveUser(index: number): void;
  cancelEdit(index: number): void;
}

// JSON DATA STORED IN CODE

let userData: User[] = [
  new User("Amit", "K.", "Sharma", "amit@gmail.com", "9876543210", Roles.ADMIN, "Delhi"),
  new User("Rahul", "", "Verma", "rahul@gmail.com", "9988776655", Roles.USER, "Mumbai"),
  new User("Sana", "A.", "Khan", "sana@gmail.com", "8877665544", Roles.MANAGER, "Kolkata")
];


let originalData: User[] = JSON.parse(JSON.stringify(userData));



class UserTable implements IUserCRUD {

  private tableBody = document.getElementById("tableBody") as HTMLTableElement;
  private buttonLoad = document.getElementById("loadBtn") as HTMLButtonElement;

  constructor() {
    this.buttonLoad.addEventListener("click", () => {
      this.buttonLoad.innerText === "Load Data"
        ? this.loadData()
        : this.refreshData();
    });
  }

  
  // LOAD DATA
  
  loadData(): void {
    try {
      document.getElementById("userTable")!.style.display = "table";

      this.renderTable();
      this.buttonLoad.innerText = "Refresh Data";
    } catch (error) {
      console.error("Load Error:", error);
      alert("Failed to load data.");
    }
  }

  
  // REFRESH DATA
  
  refreshData(): void {
    try {
      userData = JSON.parse(JSON.stringify(originalData));
      this.renderTable();
    } catch (error) {
      console.error("Refresh Error:", error);
      alert("Unable to refresh data.");
    }
  }

  
  //  DELETE USER
  
  deleteUser(index: number): void {
    try {
      userData.splice(index, 1);
      this.renderTable();
    } catch (error) {
      console.error("Delete Error:", error);
      alert("Could not delete user.");
    }
  }

  
  // EDIT USER

  editUser(index: number): void {
    try {
      userData[index].editing = true;
      this.renderTable();
    } catch (error) {
      console.error("Edit Error:", error);
      alert("Could not enter edit mode.");
    }
  }

  
  //  SAVE USER
  
  saveUser(index: number): void {
    try {
      const row = this.tableBody.rows[index];

      userData[index] = new User(
        (row.cells[0].querySelector("input") as HTMLInputElement).value,
        (row.cells[1].querySelector("input") as HTMLInputElement).value,
        (row.cells[2].querySelector("input") as HTMLInputElement).value,
        (row.cells[3].querySelector("input") as HTMLInputElement).value,
        (row.cells[4].querySelector("input") as HTMLInputElement).value,
        (row.cells[5].querySelector("select") as HTMLSelectElement).value as Roles,
        (row.cells[6].querySelector("input") as HTMLInputElement).value
      );

      userData[index].editing = false;
      this.renderTable();

    } catch (error) {
      console.error("Save Error:", error);
      alert("Could not save changes.");
    }
  }

  
  //  CANCEL EDIT

  cancelEdit(index: number): void {
    try {
      userData[index].editing = false;
      this.renderTable();
    } catch (error) {
      console.error("Cancel Error:", error);
      alert("Could not cancel edit.");
    }
  }

  
  // RENDER UI TABLE
  
  private renderTable(): void {
    this.tableBody.innerHTML = "";

    userData.forEach((user, index) => {
      let row = `<tr>`;

      if (user.editing) {
        // Now edit  Row
        row += `
          <td><input value="${user.first}"></td>
          <td><input value="${user.middle}"></td>
          <td><input value="${user.last}"></td>
          <td><input value="${user.email}"></td>
          <td><input value="${user.phone}"></td>
          <td>
            <select>
              <option ${user.role === Roles.ADMIN ? "selected" : ""}>Admin</option>
              <option ${user.role === Roles.USER ? "selected" : ""}>User</option>
              <option ${user.role === Roles.MANAGER ? "selected" : ""}>Manager</option>
            </select>
          </td>
          <td><input value="${user.address}"></td>
          <td>
            <button class="action-btn save-btn" onclick="table.saveUser(${index})">Save</button>
            <button class="action-btn cancel-btn" onclick="table.cancelEdit(${index})">Cancel</button>
          </td>
        `;
      } else {
        // Normal or old row display
        row += `
          <td>${user.first}</td>
          <td>${user.middle}</td>
          <td>${user.last}</td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
          <td>${user.role}</td>
          <td>${user.address}</td>
          <td>
            <button class="action-btn edit-btn" onclick="table.editUser(${index})">Edit</button>
            <button class="action-btn delete-btn" onclick="table.deleteUser(${index})">Delete</button>
          </td>
        `;
      }

      row += `</tr>`;
      this.tableBody.innerHTML += row;
    });
  }
}

//create object of user table instance
const table = new UserTable();
