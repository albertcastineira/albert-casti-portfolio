import { renderOpenGraphPreview } from "../../OpenGraphPreview";
import { isAppLocale } from "../../../i18n/literals";
import { routing } from "../../../i18n/routing";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    return new Response(null, { status: 404 });
  }

  return renderOpenGraphPreview(locale);
}
