
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import {
  getStudentById,
  getProjectsByStudentId,
} from "../../../src/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type StudentPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function StudentPage({
  params,
}: StudentPageProps) {
  const { id } = await params;
  const studentId = Number(id);

  if (!Number.isSafeInteger(studentId) || studentId <= 0) {
    notFound();
  }

  const student = await getStudentById(studentId);

  if (!student) {
    notFound();
  }

  const projects = await getProjectsByStudentId(studentId);

  const initials = student.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return (
    <main className="bg-light min-vh-100">

      {/* Navigation */}
      <nav className="navbar navbar-dark bg-dark py-3">
        <div className="container">
          <Link href="/" className="navbar-brand fw-bold">
            DevTeam<span className="text-info">Hub</span>
          </Link>

          <Link
            href="/#students"
            className="btn btn-outline-light btn-sm"
          >
            Back to Students
          </Link>
        </div>
      </nav>

      <div className="container py-5">

        {/* Profile Card */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body text-center p-5">

            {student.photo &&
            /^\/students\/[\w.-]+\.(jpg|jpeg|png|webp)$/i.test(
              student.photo
            ) ? (
              <Image
                src={student.photo}
                alt={student.name}
                width={150}
                height={150}
                className="rounded-circle object-fit-cover mb-3"
              />
            ) : (
              <div
                className="avatar bg-primary mx-auto mb-3"
                style={{
                  width: 150,
                  height: 150,
                  fontSize: 48,
                }}
              >
                {initials}
              </div>
            )}

            <h1 className="fw-bold">{student.name}</h1>

            <h5 className="text-primary">
              {student.specialization || "IT Student"}
            </h5>

            <p className="text-secondary">
              DevTeam Hub Member
            </p>

            {student.githubUrl &&
              /^https:\/\/github\.com\/[\w-]+\/?$/.test(
                student.githubUrl
              ) && (
                <a
                  href={student.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                >
                  GitHub Profile
                </a>
              )}
          </div>
        </div>

        {/* Biography */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h3 className="fw-bold mb-3">About Me</h3>

            <p className="text-secondary mb-0">
              {student.bio || "Biography coming soon."}
            </p>
          </div>
        </div>

        {/* Student Projects */}
        <h3 className="fw-bold mb-4">
          My Projects ({projects.length})
        </h3>

        {projects.length === 0 && (
          <div className="alert alert-info">
            No projects have been added yet.
          </div>
        )}

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6" key={project.id}>
              <div className="card project-card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="display-5 mb-3">💻</div>

                  <h5 className="fw-bold">
                    {project.title}
                  </h5>

                  <p className="text-secondary">
                    {project.description ||
                      "Description coming soon."}
                  </p>

                  {project.repositoryUrl &&
                    /^https:\/\/github\.com\//.test(
                      project.repositoryUrl
                    ) && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary btn-sm"
                      >
                        View Repository
                      </a>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white-50 text-center py-4">
        © 2026 DevTeam Hub
      </footer>

    </main>
  );
}
