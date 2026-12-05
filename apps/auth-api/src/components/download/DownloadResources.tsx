import { Link } from "@tanstack/solid-router";
import { BSIBOT_LINKS, EXTERNAL_LINK_REL } from "../../lib/landing-links";

export function DownloadResources() {
  return (
    <p class="download-resources">
      <Link to="/changelog">Notas de versão</Link>
      <a href={BSIBOT_LINKS.releases} target="_blank" rel={EXTERNAL_LINK_REL}>
        Todas as versões no GitHub
      </a>
      <a href={BSIBOT_LINKS.troubleshooting} target="_blank" rel={EXTERNAL_LINK_REL}>
        Solução de problemas
      </a>
    </p>
  );
}
