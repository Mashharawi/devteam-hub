
import { db } from "../prisma/db";

export async function getStudents() {
  return await db.orm.public.Student.all();
}

export async function getProjects() {
  return await db.orm.public.Project.all();
}

export async function getAnnouncements() {
  return await db.orm.public.Announcement.all();
}

export async function getStudentByEmail(email: string) {
  return await db.orm.public.Student
    .where({ email })
    .first();
}

export async function getStudentById(id: number) {
  return await db.orm.public.Student
    .where({ id })
    .first();
}

export async function getDashboardData() {
  const [students, projects, announcements] = await Promise.all([
    getStudents(),
    getProjects(),
    getAnnouncements(),
  ]);

  return {
    students,
    projects,
    announcements,
    counts: {
      students: students.length,
      projects: projects.length,
      announcements: announcements.length,
    },
  };
}
export async function getProjectsByStudentId(studentId: number) {
  return await db.orm.public.Project
    .where({ studentId })
    .all();
}
