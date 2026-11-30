import { cookies } from "next/headers";
import path from "node:path";
import { createSiteVisitHandler } from "@/lib/site-sayaci/server.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const origin = "https://ventureproof.seymata.com";
const responseHeaders = { "Cache-Control": "no-store" };

let kit: ReturnType<typeof createSiteVisitHandler> | undefined;

type RouteContext = { params: Promise<{ endpoint: string }> };

async function handle(request: Request, context: RouteContext) {
  const { endpoint } = await context.params;
  if (endpoint === "guest" && request.method === "GET") {
    const hasSession = (await cookies()).has("vp_session");
    return new Response(null, { status: hasSession ? 204 : 401, headers: responseHeaders });
  }
  if (!["client.mjs", "page"].includes(endpoint) || request.headers.get("host") !== new URL(origin).host ||
      process.env.VENTUREPROOF_SITE_VISITS_ENABLED === "0") {
    return new Response(null, { status: 404, headers: responseHeaders });
  }
  try {
    kit ??= createSiteVisitHandler({
      appId: "ventureproof-ai",
      origin,
      enabled: true,
      root: path.join(process.env.DATA_DIR || path.join(process.cwd(), ".data"), "site-sayaci"),
    });
    const captured = new Headers();
    let output: BodyInit | null = null;
    const response = {
      statusCode: 200,
      setHeader(name: string, value: string) { captured.set(name, value); },
      end(bytes?: Buffer) { if (bytes) output = new Uint8Array(bytes); },
    };
    await kit.handler({
      url: `/.well-known/site-visits/${endpoint}`,
      method: request.method,
      headers: Object.fromEntries(request.headers),
      async *[Symbol.asyncIterator]() {
        const reader = request.body?.getReader();
        if (!reader) return;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            yield value;
          }
        } finally {
          reader.releaseLock();
        }
      },
    }, response);
    return new Response(output, { status: response.statusCode, headers: captured });
  } catch {
    return new Response(null, { status: 503, headers: responseHeaders });
  }
}

export const GET = handle;
export const HEAD = handle;
export const POST = handle;
