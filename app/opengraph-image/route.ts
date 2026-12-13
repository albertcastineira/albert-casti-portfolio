import { routing } from "../../i18n/routing";
import { renderOpenGraphPreview } from "../OpenGraphPreview";

export function GET() {
  return renderOpenGraphPreview(routing.defaultLocale);
}
