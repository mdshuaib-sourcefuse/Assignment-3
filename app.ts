enum Roles {
  ADMIN = "Admin",
  USER = "User",
  MANAGER = "Manager",
}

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

interface IUserCRUD {
  loadData(): void;
  refreshData(): void;
  deleteUser(index: number): void;
  editUser(index: number): void;
  saveUser(index: number): void;
  cancelEdit(index: number): void;
}

const userData: User[] = [
  new User("Amit", "K", "Sharma", "amit@gmail.com", "9876543210", Roles.ADMIN, "Delhi"),
  new User("Rahul", "P", "Verma", "rahul@gmail.com", "9988776655", Roles.USER, "Mumbai"),
  new User("Sana", "N", "Khan", "sana@gmail.com", "8877665544", Roles.MANAGER, "Kolkata"),
];

function validateUser(user: User): string | null {
  if (!user.first) return "First name is required";
  if (!user.last) return "Last name is required";

  if (!user.email || user.email.indexOf("@") === -1) {
    return "Invalid email";
  }

  if (!user.phone || user.phone.length !== 10) {
    return "Phone number must be 10 digits";
  }

  if (!user.address) return "Address is required";

  return null;
}

class UserStore {
  private users: User[];
  private original: User[];

  constructor(initialData: User[]) {
    this.users = JSON.parse(JSON.stringify(initialData));
    this.original = JSON.parse(JSON.stringify(initialData));
  }

  getAll(): User[] {
    return this.users;
  }

  reset(): void {
    this.users = JSON.parse(JSON.stringify(this.original));
  }

  delete(index: number): void {
    this.users.splice(index, 1);
  }

  setEditing(index: number, value: boolean): void {
    this.users[index].editing = value;
  }

  update(index: number, user: User): void {
    this.users[index] = user;
  }
}

class UserTable implements IUserCRUD {
  private tableBody = document.getElementById("tableBody") as HTMLTableElement;
  private buttonLoad = document.getElementById("loadBtn") as HTMLButtonElement;

  constructor(private store: UserStore) {
    this.buttonLoad.addEventListener("click", () => {
      this.buttonLoad.innerText === "Load Data"
        ? this.loadData()
        : this.refreshData();
    });
  }

  loadData(): void {
    document.getElementById("userTable")!.style.display = "table";
    this.renderTable();
    this.buttonLoad.innerText = "Refresh Data";
  }

  refreshData(): void {
    this.store.reset();
    this.renderTable();
  }

  deleteUser(index: number): void {
    this.store.delete(index);
    this.renderTable();
  }

  editUser(index: number): void {
    this.store.setEditing(index, true);
    this.renderTable();
  }

  saveUser(index: number): void {
    const row = this.tableBody.rows[index];

    const updatedUser = new User(
      (row.cells[0].querySelector("input") as HTMLInputElement).value,
      (row.cells[1].querySelector("input") as HTMLInputElement).value,
      (row.cells[2].querySelector("input") as HTMLInputElement).value,
      (row.cells[3].querySelector("input") as HTMLInputElement).value,
      (row.cells[4].querySelector("input") as HTMLInputElement).value,
      (row.cells[5].querySelector("select") as HTMLSelectElement).value as Roles,
      (row.cells[6].querySelector("input") as HTMLInputElement).value
    );

    const error = validateUser(updatedUser);
    if (error) {
      alert(error);
      return;
    }

    updatedUser.editing = false;
    this.store.update(index, updatedUser);
    this.renderTable();
  }

  cancelEdit(index: number): void {
    this.store.setEditing(index, false);
    this.renderTable();
  }

  private renderTable(): void {
    this.tableBody.innerHTML = "";

    this.store.getAll().forEach((user, index) => {
      let row = `<tr>`;

      if (user.editing) {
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
            <button onclick="table.saveUser(${index})">Save</button>
            <button onclick="table.cancelEdit(${index})">Cancel</button>
          </td>
        `;
      } else {
        row += `
          <td>${user.first}</td>
          <td>${user.middle}</td>
          <td>${user.last}</td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
          <td>${user.role}</td>
          <td>${user.address}</td>
          <td>
            <button onclick="table.editUser(${index})">Edit</button>
            <button onclick="table.deleteUser(${index})">Delete</button>
          </td>
        `;
      }

      row += `</tr>`;
      this.tableBody.innerHTML += row;
    });
  }
}
const store = new UserStore(userData);
const table = new UserTable(store);
