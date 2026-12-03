/** Visitor or account metadata sent to Pendo. */
type PendoMetadata = Record<string, string | number | boolean | string[]>;

interface PendoIdentity {
  visitor: PendoMetadata & { id: string };
  account?: PendoMetadata & { id: string };
}

/** The Pendo web SDK, loaded by the install snippet in index.html. */
interface Pendo {
  initialize(options: PendoIdentity & { buildId?: string }): void;
  identify(identity: PendoIdentity): void;
  /** Only defined once the agent script has loaded; the install snippet does not stub it. */
  clearSession?: () => void;
}

declare var pendo: Pendo;
