import { notFound } from "next/navigation";
import Modal from "@/components/site/Modal";
import ProjectDetail from "@/components/site/ProjectDetail";
import { getProject } from "@/lib/projects";
import { PROJECT_IMAGES } from "@/lib/projectImages";
import { getDictionary } from "@/lib/dictionaries";
import { langFrom } from "@/lib/locale";

/* Intercepts /<lang>/projects/<slug> when it is reached from inside the app,
 * so the write-up opens over the list instead of replacing it. A hard load of
 * the same URL — a pasted link, a refresh — skips this and renders the full
 * page at app/[lang]/projects/[slug] instead. Same component either way. */
export default async function ProjectModal(
  props: PageProps<"/[lang]/projects/[slug]">,
) {
  const lang = await langFrom(props.params);
  const { slug } = await props.params;
  const project = getProject(slug, lang);
  if (!project) notFound();

  return (
    <Modal closeLabel={getDictionary(lang).shell.close}>
      <ProjectDetail
        lang={lang}
        project={project}
        shots={PROJECT_IMAGES[slug] ?? []}
        /* Pinned to the top of the sheet, not centred in it. `top-[50dvh]`
         * with a -50% transform pulled the aside half its own height above
         * the sheet whenever the shots were too short for the sticky to
         * engage, and sassp — the one project with a single shot — lost its
         * title off the top of the screen. Centring it in the grid row
         * instead only moves the problem to the long write-ups, where the
         * row is 10,000px tall and the title starts somewhere past the
         * fold. Top-aligned is the only position that holds for both. */
        stickyTop="md:top-8"
        /* The sheet is as wide as the screen; the shots are not. Capped and
         * centred in their track, so they never scale past their source. */
        shotClass="mx-auto w-full max-w-[560px]"
      />
    </Modal>
  );
}
