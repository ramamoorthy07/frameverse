import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Client gallery authentication adapter. The presentation layer only talks to this interface,
 * so the demo provider can be replaced by a real identity provider or database lookup.
 */
export interface ClientAuthProvider {
  readonly configured: boolean;
  verify(email: string, accessCode: string): Promise<{ galleryId: string } | null>;
}

const digest = (value: string) => createHash("sha256").update(value).digest();

class DemoAccessCodeProvider implements ClientAuthProvider {
  private readonly code = process.env.CLIENT_DEMO_CODE?.trim() ?? "";

  get configured() {
    return this.code.length > 0;
  }

  async verify(_email: string, accessCode: string) {
    if (!this.configured) return null;
    const matches = timingSafeEqual(digest(accessCode.trim()), digest(this.code));
    return matches ? { galleryId: "demo" } : null;
  }
}

export const clientAuth: ClientAuthProvider = new DemoAccessCodeProvider();
