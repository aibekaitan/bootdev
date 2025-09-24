// types.ts
export class Project {
  completed: boolean;
  id: string;
  title: string;
  assignees: number;

  constructor(
    completed: boolean,
    id: string,
    title: string,
    assignees: number
  ) {
    this.completed = completed;
    this.id = id;
    this.title = title;
    this.assignees = assignees;
  }
}

export class UserProfile {
  user: {
    name:string;
  };
  name: string;
  role: string;
  experience: string;
  remote: number;

  constructor(
    user:{
      name:string
    },
    name: string,
    role: string,
    experience: string,
    remote: number
  ) {
    this.user = user
    this.name = name;
    this.role = role;
    this.experience = experience;
    this.remote = remote;
  }
}