import Link from "next/link";
import { getDashboardData } from "../src/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const colors = ["primary", "success", "warning", "info", "danger"];

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

function getProjectIcon(title: string) {
  const value = title.toLowerCase();

  if (value.includes("linux")) return "🐧";
  if (value.includes("docker")) return "🐳";
  if (value.includes("aws")) return "☁️";
  if (value.includes("kubernetes")) return "☸️";
  if (value.includes("terraform")) return "🏗️";

  return "💻";
}

export default async function Home() {
  const { students, projects, announcements, counts } =
    await getDashboardData();

  const studentNames = new Map(
    students.map((student) => [student.id, student.name])
  );

  return (
    <main>
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#">
            DevTeam<span className="text-info">Hub</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#students">Students</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#announcements">
                  Announcements
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a
                  className="btn btn-info text-dark fw-semibold px-4"
                  href="#students"
                >
                  Meet Our Team
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section text-white py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge bg-info text-dark mb-3 px-3 py-2">
                IT & DevOps Training Community
              </span>

              <h1 className="display-3 fw-bold mb-4">
                Learn Together.
                <br />
                <span className="text-info">Build Together.</span>
              </h1>

              <p className="lead text-white-50 mb-4">
                A collaborative community of future IT professionals,
                learning modern technologies, sharing knowledge,
                and building real-world projects together.
              </p>

              <a
                href="#students"
                className="btn btn-info btn-lg fw-semibold me-2"
              >
                Meet Our Students
              </a>

              <a
                href="#projects"
                className="btn btn-outline-light btn-lg"
              >
                Explore Projects
              </a>
            </div>

            <div className="col-lg-5">
              <div className="hero-card p-4 rounded-4 shadow-lg">
                <div className="text-center mb-4">
                  <div className="display-1">👨‍💻</div>
                  <h3 className="fw-bold mt-2">DevTeam Hub</h3>
                  <p className="text-white-50 mb-0">
                    One Team. One Vision.
                  </p>
                </div>

                <div className="row text-center g-3">
                  <div className="col-4">
                    <h2 className="fw-bold text-info">
                      {counts.students}
                    </h2>
                    <small>Students</small>
                  </div>

                  <div className="col-4">
                    <h2 className="fw-bold text-info">01</h2>
                    <small>Trainer</small>
                  </div>

                  <div className="col-4">
                    <h2 className="fw-bold text-info">∞</h2>
                    <small>Ideas</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Statistics */}
      <section className="container py-5">
        <div className="row g-4 text-center">
          {[
            [counts.students, "Active Students"],
            [counts.projects, "Learning Projects"],
            [counts.announcements, "Announcements"],
            [1, "Trainer"],
          ].map(([number, label]) => (
            <div className="col-6 col-lg-3" key={label}>
              <div className="stat-card p-4 rounded-3 h-100">
                <h2 className="fw-bold text-primary">
                  {number}
                </h2>
                <p className="text-secondary mb-0">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Students */}
      <section id="students" className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-primary fw-semibold">
              OUR COMMUNITY
            </span>
            <h2 className="fw-bold display-6 mt-2">
              Meet Our Students
            </h2>
            <p className="text-secondary">
              Meet the people behind our growing IT community.
            </p>
          </div>

          {students.length === 0 && (
            <p className="text-center text-secondary">
              No students have been added yet.
            </p>
          )}

          <div className="row g-4 justify-content-center">
            {students.map((student, index) => (
              <div
                className="col-sm-6 col-lg-3"
                key={student.id}
              >
                <div className="card student-card border-0 shadow-sm h-100 text-center p-3">
                  <div className="card-body d-flex flex-column">
                    <div
                      className={`avatar bg-${colors[index % colors.length]} mx-auto mb-3`}
                    >
                      {getInitials(student.name)}
                    </div>

                    <h5 className="fw-bold">
                      {student.name}
                    </h5>

                    <p className="text-primary small fw-semibold">
                      {student.specialization || "IT Student"}
                    </p>

                    <p className="text-secondary small">
                      {student.bio || "Biography coming soon."}
                    </p>

                    <div className="mt-auto pt-3 d-flex flex-column gap-2">
                      <Link
                        href={`/students/${student.id}`}
                        className="btn btn-primary btn-sm"
                      >
                        View Profile
                      </Link>

                      {student.githubUrl &&
                        /^https:\/\/github\.com\/[\w-]+\/?$/.test(student.githubUrl) && (
                          <a
                            href={student.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline-dark btn-sm"
                          >
                            GitHub Profile
                          </a>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Projects */}
      <section id="projects" className="container py-5">
        <div className="text-center mb-5">
          <span className="text-primary fw-semibold">
            WHAT WE BUILD
          </span>

          <h2 className="fw-bold display-6 mt-2">
            Featured Projects
          </h2>

          <p className="text-secondary">
            Practical projects developed by our community.
          </p>
        </div>

        {projects.length === 0 && (
          <p className="text-center text-secondary">
            No projects have been added yet.
          </p>
        )}

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-4" key={project.id}>
              <div className="card project-card border-0 shadow-sm h-100 p-3">
                <div className="card-body">
                  <div className="display-5 mb-3">
                    {getProjectIcon(project.title)}
                  </div>

                  <h5 className="fw-bold">
                    {project.title}
                  </h5>

                  <p className="text-secondary">
                    {project.description || "Description coming soon."}
                  </p>

                  <span className="badge bg-primary-subtle text-primary">
                    {studentNames.get(project.studentId) ||
                      "DevTeam Hub"}
                  </span>

                  {project.repositoryUrl &&
                    /^https:\/\/github\.com\//.test(project.repositoryUrl) && (
                    <div className="mt-3">
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary btn-sm"
                      >
                        View Repository
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Announcements */}
      <section id="announcements" className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-primary fw-semibold">
              STAY UPDATED
            </span>

            <h2 className="fw-bold display-6 mt-2">
              Announcements
            </h2>

            <p className="text-secondary">
              Latest news from our training community.
            </p>
          </div>

          {announcements.length === 0 && (
            <p className="text-center text-secondary">
              No announcements yet.
            </p>
          )}

          <div className="row g-4">
            {announcements.map((announcement) => (
              <div className="col-md-6" key={announcement.id}>
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">
                    <div className="fs-2 mb-2">📢</div>

                    <h5 className="fw-bold">
                      {announcement.title}
                    </h5>

                    <p className="text-secondary">
                      {announcement.content}
                    </p>

                    <small className="text-muted">
                      {new Date(
                        String(announcement.createdAt)
                      ).toLocaleDateString("en-GB", {
                        timeZone: "UTC",
                      })}
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-dark text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold">
            Building the Next Generation of IT Professionals
          </h2>
          <p className="text-white-50 mt-3">
            Learn, collaborate, share knowledge, and grow together.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white-50 py-4">
        <div className="container text-center">
          <p className="mb-1">
            © 2026 DevTeam Hub. All Rights Reserved.
          </p>
          <small>
            Built with Next.js, Bootstrap 5, Prisma 8 & PostgreSQL.
          </small>
        </div>
      </footer>
    </main>
  );
}
