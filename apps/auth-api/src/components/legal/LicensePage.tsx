import licenseText from "../../../../../LICENSE?raw";
import { LICENSE_META, LICENSE_ROUTE, LICENSE_UPDATED_AT } from "../../lib/license";
import { LegalPage } from "./LegalPage";

export function LicensePage() {
  return (
    <LegalPage route={LICENSE_ROUTE} title={LICENSE_META.title} updatedAt={LICENSE_UPDATED_AT} language="pt-BR">
      <p>
        O FronBot é distribuído sob a PolyForm Noncommercial License 1.0.0, que permite o uso para fins não comerciais.
        O texto oficial está em inglês e é reproduzido abaixo sem alterações. É ele que vale.
      </p>
      <pre class="license-text" lang="en">
        {licenseText}
      </pre>
    </LegalPage>
  );
}
