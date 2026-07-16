import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <span className="mb-4 rounded-full border px-3 py-1 text-sm text-fd-muted-foreground">
        Native USDC transfers across EVM and Stellar
      </span>
      <h1 className="max-w-2xl text-3xl font-bold sm:text-5xl">
        @zethub/bridge
      </h1>
      <p className="mt-4 max-w-xl text-fd-muted-foreground">
        A framework free TypeScript SDK for moving native USDC across chains
        with Circle CCTP V2. Bring your own signers and RPCs, and drive the
        bridge from the browser or Node.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/docs"
          className="rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground"
        >
          Read the docs
        </Link>
        <Link
          href="/docs/quick-start"
          className="rounded-lg border px-5 py-2.5 font-medium"
        >
          Quick start
        </Link>
      </div>
    </main>
  );
}
