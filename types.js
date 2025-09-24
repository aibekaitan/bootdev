// types.ts
export class Project {
    completed;
    id;
    title;
    assignees;
    constructor(completed, id, title, assignees) {
        this.completed = completed;
        this.id = id;
        this.title = title;
        this.assignees = assignees;
    }
}

export class UserProfile {
  constructor(user, name, role, experience, remote) {
    this.user = user;
    this.name = name;
    this.role = role;
    this.experience = experience;
    this.remote = remote;
  }
}

//# sourceMappingURL=types.js.map