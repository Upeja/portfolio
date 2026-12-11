"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Project } from "@/lib/data";

export function ProjectDialog({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `dlg-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className="details-btn"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        View details
        <span aria-hidden="true">→</span>
      </button>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby={titleId}
        // Clicking the dimmed backdrop (the dialog element itself) closes it
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="project-dialog-body">
          <div className="project-dialog-head">
            <h3 id={titleId}>{project.name}</h3>
            <button type="button" className="dialog-close" onClick={close} aria-label="Close">
              ✕
            </button>
          </div>

          <p className="project-dialog-summary">{project.summary}</p>

          {project.result && <p className="project-dialog-result">{project.result}</p>}

          {project.images && project.images.length > 0 && (
            <div className="project-dialog-gallery">
              {project.images.map((img) => (
                <Image
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  width={1280}
                  height={800}
                  sizes="(max-width: 48rem) 100vw, 44rem"
                />
              ))}
            </div>
          )}

          <h4>How it works</h4>
          <ul className="bullets">
            {project.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <ul className="stack" aria-label="Technologies used">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          {(project.href || project.demo) && (
            <div className="project-dialog-links">
              {project.demo && (
                <a className="btn btn-primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              )}
              {project.href && (
                <a className="btn btn-ghost" href={project.href} target="_blank" rel="noopener noreferrer">
                  Code on GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
