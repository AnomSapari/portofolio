"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from "react";
import {
  checkAdminSession,
  loginAdmin,
  logoutAdmin,
  saveProject,
  type Project,
  type ProjectStatus,
} from "@/app/admin-actions";
import { whatsappHref } from "@/lib/whatsapp";

const tabs: { id: ProjectStatus; label: string }[] = [
  { id: "live", label: "Sudah Berjalan (Live)" },
  { id: "development", label: "Sedang Dikembangkan" },
];

const emptyDraft: Omit<Project, "id"> & { id?: string } = {
  name: "",
  description: "",
  status: "live",
  mark: "",
  accent: "#38bdf8",
  website: "",
  repository: "",
  image: "",
};

const projectMessage = (name: string) =>
  `Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik bertanya tentang proyek ${name} dan konsultasi pembuatan website sesuai kebutuhan saya.`;

export default function Portfolio({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [activeTab, setActiveTab] = useState<ProjectStatus>("live");
  const [isAdmin, setIsAdmin] = useState(false);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState(emptyDraft);
  const [isSaving, setIsSaving] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const loginDialog = useRef<HTMLDialogElement>(null);
  const projectDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    checkAdminSession().then(setIsAdmin).catch(() => setIsAdmin(false));
  }, []);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight": nextIndex = (currentIndex + 1) % tabs.length; break;
      case "ArrowLeft": nextIndex = (currentIndex - 1 + tabs.length) % tabs.length; break;
      case "Home": nextIndex = 0; break;
      case "End": nextIndex = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActiveTab(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const result = await loginAdmin(new FormData(event.currentTarget));
    if (result.ok) {
      setIsAdmin(true);
      loginDialog.current?.close();
      setMessage("");
    } else {
      setMessage(result.message);
    }
  }

  function openEditor(project?: Project) {
    setDraft(project ? { ...project, image: project.image || "" } : { ...emptyDraft });
    setMessage("");
    projectDialog.current?.showModal();
  }

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage("Pilih file JPG, PNG, atau WebP.");
      event.currentTarget.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setMessage("Ukuran foto maksimal 2 MB.");
      event.currentTarget.value = "";
      return;
    }
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("File tidak terbaca."));
      reader.onerror = () => reject(new Error("File tidak terbaca."));
      reader.readAsDataURL(file);
    }).catch((error: Error) => {
      setMessage(error.message);
      return "";
    });
    if (dataUrl) {
      setDraft((current) => ({ ...current, image: dataUrl }));
      setMessage("");
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSaving(true);
    try {
      const result = await saveProject(JSON.stringify(draft));
      if (!result.ok) {
        setMessage(result.message);
        return;
      }
      setProjects((current) => {
        const index = current.findIndex((project) => project.id === result.project.id);
        return index < 0
          ? [...current, result.project]
          : current.map((project, itemIndex) => itemIndex === index ? result.project : project);
      });
      setActiveTab(result.project.status);
      setNotice(result.storage === "export-only"
        ? "Perubahan tampil selama sesi ini. Unduh JSON untuk menyimpannya ke repositori."
        : "Proyek tersimpan di data/projects.json.");
      projectDialog.current?.close();
    } finally {
      setIsSaving(false);
    }
  }

  function exportProjects() {
    const blob = new Blob([`${JSON.stringify(projects, null, 2)}\n`], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "projects.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function handleLogout() {
    await logoutAdmin();
    setIsAdmin(false);
    setMessage("Mode kelola sudah ditutup.");
  }

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="portfolio-container">
        <header className="portfolio-header">
          <span className="portfolio-eyebrow"><span aria-hidden="true" />Portofolio</span>
          <h2>Karya nyata, <span className="gradient-text">terus bertambah</span></h2>
          <p>Beberapa proyek sudah bisa dikunjungi, sebagian lain masih saya kembangkan. Tiap proyek dibuat untuk kebutuhan yang berbeda.</p>
        </header>

        <div className="portfolio-toolbar">
          <div className="portfolio-tabs" role="tablist" aria-label="Filter status proyek">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={`portfolio-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`portfolio-panel-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                className="portfolio-tab"
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >{tab.label}<span className="portfolio-tab-count">{projects.filter((project) => project.status === tab.id).length}</span></button>
            ))}
          </div>
          {isAdmin && <div className="admin-actions"><button className="admin-add-button" type="button" onClick={() => openEditor()}>+ Tambah Project Baru</button><button className="admin-export-button" type="button" onClick={exportProjects}>Unduh JSON</button><button className="admin-export-button" type="button" onClick={handleLogout}>Keluar</button></div>}
        </div>

        {tabs.map((tab) => (
          <div key={tab.id} id={`portfolio-panel-${tab.id}`} role="tabpanel" aria-labelledby={`portfolio-tab-${tab.id}`} tabIndex={0} hidden={activeTab !== tab.id} className="portfolio-panel">
            <div className="project-grid">
              {projects.filter((project) => project.status === tab.id).map((project) => (
                <article className="project-card" key={project.id}>
                  <div className="project-image-wrap">
                    <Image src={project.image || "/project-placeholder.svg"} alt={`Screenshot landing page ${project.name}`} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" unoptimized />
                    <span className={`project-status project-status-${project.status}`}><span aria-hidden="true" />{project.status === "live" ? "Sudah Berjalan" : "Sedang Dikembangkan"}</span>
                  </div>
                  <div className="project-card-body">
                    <div className="project-card-heading">
                      <div className="project-mark" aria-hidden="true" style={{ color: project.accent, background: `linear-gradient(145deg, ${project.accent}30, rgba(255,255,255,0.03))` }}>{project.mark}</div>
                      {isAdmin && <button className="project-edit-button" type="button" onClick={() => openEditor(project)}>Edit Link &amp; Foto</button>}
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-actions">
                      {project.status === "live" && project.website ? (
                        <a className="project-action project-action-primary" href={project.website} aria-label={`Kunjungi website ${project.name} (tab baru)`} target="_blank" rel="noopener noreferrer">Website <span aria-hidden="true">↗</span></a>
                      ) : (
                        <span className="project-links-pending">{project.status === "live" ? "Segera Hadir" : "Dalam Pengembangan"}</span>
                      )}
                      {project.repository && <a className="project-action project-action-secondary" href={project.repository} aria-label={`Lihat GitHub ${project.name} (tab baru)`} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
                      <a className="project-action project-action-chat" href={whatsappHref(projectMessage(project.name))} target="_blank" rel="noopener noreferrer">Tanya demo via WhatsApp</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="portfolio-admin-footer">
          <span role="status">{isAdmin ? `Mode kelola aktif. ${notice}` : message}</span>
          {!isAdmin && <button type="button" className="admin-login-trigger" onClick={() => { setMessage(""); loginDialog.current?.showModal(); }}><span aria-hidden="true">🔒</span> Mode Kelola</button>}
        </div>
      </div>

      <dialog className="admin-dialog admin-login-dialog" ref={loginDialog} aria-labelledby="admin-login-title" onClose={() => setMessage("")}>
        <div className="admin-dialog-heading"><div><span className="admin-dialog-eyebrow">Area terbatas</span><h1 id="admin-login-title">Masuk Mode Kelola</h1></div><button className="dialog-close" type="button" aria-label="Tutup" onClick={() => loginDialog.current?.close()}>×</button></div>
        <p className="admin-dialog-copy">Masukkan password admin. Verifikasi dilakukan di server.</p>
        <form className="admin-form" onSubmit={handleLogin}>
          <label htmlFor="admin-password">Password admin</label>
          <input id="admin-password" name="password" type="password" autoComplete="current-password" required maxLength={256} autoFocus />
          {message && <p className="admin-form-message" role="alert">{message}</p>}
          <button className="admin-add-button" type="submit">Masuk</button>
        </form>
      </dialog>

      <dialog className="admin-dialog" ref={projectDialog} aria-labelledby="project-dialog-title" onClose={() => setMessage("")}>
        <div className="admin-dialog-heading"><div><span className="admin-dialog-eyebrow">Data portofolio</span><h1 id="project-dialog-title">{draft.id ? "Edit proyek" : "Tambah proyek"}</h1></div><button className="dialog-close" type="button" aria-label="Tutup" onClick={() => projectDialog.current?.close()}>×</button></div>
        <form className="admin-form" onSubmit={handleSave}>
          <label htmlFor="project-name">Judul proyek</label><input id="project-name" value={draft.name} maxLength={80} required autoFocus onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
          <label htmlFor="project-description">Deskripsi</label><textarea id="project-description" value={draft.description} maxLength={600} rows={4} required onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
          <label htmlFor="project-status">Status</label><select id="project-status" value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as ProjectStatus })}><option value="live">Live</option><option value="development">Dalam Pengembangan</option></select>
          <label htmlFor="project-website">URL website (opsional, wajib https://)</label><input id="project-website" type="url" inputMode="url" placeholder="https://contoh.com" value={draft.website || ""} onChange={(event) => setDraft({ ...draft, website: event.target.value })} />
          <label htmlFor="project-repository">URL GitHub (opsional, wajib https://)</label><input id="project-repository" type="url" inputMode="url" placeholder="https://github.com/..." value={draft.repository || ""} onChange={(event) => setDraft({ ...draft, repository: event.target.value })} />
          <label htmlFor="project-image">Screenshot landing page (JPG, PNG, WebP; maksimal 2 MB)</label><input id="project-image" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} />
          {draft.image && <div className="admin-image-preview"><Image src={draft.image} alt="Pratinjau screenshot proyek" fill sizes="(max-width: 600px) 100vw, 500px" unoptimized /><button type="button" onClick={() => setDraft({ ...draft, image: "" })}>Hapus foto</button></div>}
          {message && <p className="admin-form-message" role="alert">{message}</p>}
          <div className="admin-form-actions"><button className="admin-export-button" type="button" onClick={() => projectDialog.current?.close()}>Batal</button><button className="admin-add-button" type="submit" disabled={isSaving}>{isSaving ? "Menyimpan…" : "Simpan proyek"}</button></div>
        </form>
      </dialog>
    </section>
  );
}
