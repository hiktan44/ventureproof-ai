export function createSiteVisitHandler(options: {
  enabled: boolean;
  appId: string;
  origin: string;
  root: string;
}): {
  handler(
    request: AsyncIterable<Uint8Array> & { url: string; method: string; headers: Record<string, string> },
    response: { statusCode: number; setHeader(name: string, value: string): void; end(bytes?: Buffer): void },
  ): Promise<void>;
  close(): void;
};
