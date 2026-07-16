"use client";

import { useMemo, useState } from "react";

type Env = "mainnet" | "testnet";
type Family = "evm" | "stellar";

const EVM_SHARED: Record<
  Env,
  { tokenMessenger: string; messageTransmitter: string }
> = {
  mainnet: {
    tokenMessenger: "0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d",
    messageTransmitter: "0x81D40F21F12A8F0E3252Bccb954D722d4c464B64",
  },
  testnet: {
    tokenMessenger: "0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA",
    messageTransmitter: "0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275",
  },
};

interface EvmChain {
  id: string;
  name: string;
  chainId: number;
  domain: number;
  usdc: string;
  explorer: string;
}

const EVM_CHAINS: Record<Env, EvmChain[]> = {
  mainnet: [
    {
      id: "ethereum",
      name: "Ethereum",
      chainId: 1,
      domain: 0,
      usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      explorer: "https://etherscan.io",
    },
    {
      id: "avalanche",
      name: "Avalanche",
      chainId: 43114,
      domain: 1,
      usdc: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
      explorer: "https://snowtrace.io",
    },
    {
      id: "optimism",
      name: "OP Mainnet",
      chainId: 10,
      domain: 2,
      usdc: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      explorer: "https://optimistic.etherscan.io",
    },
    {
      id: "arbitrum",
      name: "Arbitrum",
      chainId: 42161,
      domain: 3,
      usdc: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      explorer: "https://arbiscan.io",
    },
    {
      id: "base",
      name: "Base",
      chainId: 8453,
      domain: 6,
      usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      explorer: "https://basescan.org",
    },
    {
      id: "polygon",
      name: "Polygon",
      chainId: 137,
      domain: 7,
      usdc: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      explorer: "https://polygonscan.com",
    },
    {
      id: "unichain",
      name: "Unichain",
      chainId: 130,
      domain: 10,
      usdc: "0x078D782b760474a361dDA0AF3839290b0EF57AD6",
      explorer: "https://uniscan.xyz",
    },
    {
      id: "linea",
      name: "Linea",
      chainId: 59144,
      domain: 11,
      usdc: "0x176211869cA2b568f2A7D4EE941E073a821EE1ff",
      explorer: "https://lineascan.build",
    },
    {
      id: "codex",
      name: "Codex",
      chainId: 81224,
      domain: 12,
      usdc: "0xd996633a415985DBd7D6D12f4A4343E31f5037cf",
      explorer: "https://explorer.codex.xyz",
    },
    {
      id: "sonic",
      name: "Sonic",
      chainId: 146,
      domain: 13,
      usdc: "0x29219dd400f2Bf60E5a23d13be72b486d4038894",
      explorer: "https://sonicscan.org",
    },
    {
      id: "worldchain",
      name: "World Chain",
      chainId: 480,
      domain: 14,
      usdc: "0x79A02482A880bCe3F13E09da970dC34dB4cD24D1",
      explorer: "https://worldscan.org",
    },
    {
      id: "sei",
      name: "Sei",
      chainId: 1329,
      domain: 16,
      usdc: "0xe15fC38F6D8c56aF07bbCBe3BAf5708A2Bf42392",
      explorer: "https://seitrace.com",
    },
    {
      id: "hyperevm",
      name: "HyperEVM",
      chainId: 999,
      domain: 19,
      usdc: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
      explorer: "https://hyperevmscan.io",
    },
  ],
  testnet: [
    {
      id: "ethereum-sepolia",
      name: "Ethereum Sepolia",
      chainId: 11155111,
      domain: 0,
      usdc: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
      explorer: "https://sepolia.etherscan.io",
    },
    {
      id: "avalanche-fuji",
      name: "Avalanche Fuji",
      chainId: 43113,
      domain: 1,
      usdc: "0x5425890298aed601595a70AB815c96711a31Bc65",
      explorer: "https://testnet.snowtrace.io",
    },
    {
      id: "optimism-sepolia",
      name: "OP Sepolia",
      chainId: 11155420,
      domain: 2,
      usdc: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
      explorer: "https://sepolia-optimism.etherscan.io",
    },
    {
      id: "arbitrum-sepolia",
      name: "Arbitrum Sepolia",
      chainId: 421614,
      domain: 3,
      usdc: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
      explorer: "https://sepolia.arbiscan.io",
    },
    {
      id: "base-sepolia",
      name: "Base Sepolia",
      chainId: 84532,
      domain: 6,
      usdc: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
      explorer: "https://sepolia.basescan.org",
    },
    {
      id: "polygon-amoy",
      name: "Polygon Amoy",
      chainId: 80002,
      domain: 7,
      usdc: "0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582",
      explorer: "https://amoy.polygonscan.com",
    },
  ],
};

interface StellarNet {
  tokenMessenger: string;
  messageTransmitter: string;
  cctpForwarder: string;
  usdc: string;
  issuer: string;
  domain: number;
  explorer: string;
}

const STELLAR: Record<Env, StellarNet> = {
  mainnet: {
    tokenMessenger: "CAE2G5Z77UP7GYPYGFOWFGW7C7J6I4YP2AFGSADRKQY62SYUFLPNFTXL",
    messageTransmitter:
      "CACMENFFJPJMSDAJQLX4R7K3SFZIW2LJSE3R2UMLGSWHFHS353FVXAZV",
    cctpForwarder: "CBZL2IH7F6BIDAA3WBNXYKIXSATJGMSW7K5P5MJ6STX5RXN47TZJDF5T",
    usdc: "CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75",
    issuer: "GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN",
    domain: 27,
    explorer: "https://stellar.expert/explorer/public",
  },
  testnet: {
    tokenMessenger: "CDNG7HXAPBWICI2E3AUBP3YZWZELJLYSB6F5CC7WLDTLTHVM74SLRTHP",
    messageTransmitter:
      "CBJ6MTCKKZG73PMDZCJMSFRD7DQEMI4FKDH7CGDSV4W6FHCRBCQAVVJY",
    cctpForwarder: "CA66Q2WFBND6V4UEB7RD4SAXSVIWMD6RA4X3U32ELVFGXV5PJK4T4VSZ",
    usdc: "CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA",
    issuer: "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5",
    domain: 27,
    explorer: "https://stellar.expert/explorer/testnet",
  },
};

function Segmented<T extends string>(props: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-lg border border-fd-border bg-fd-secondary/40 p-0.5 text-sm">
      {props.options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => props.onChange(o.value)}
          className={
            props.value === o.value
              ? "rounded-md bg-fd-primary px-3 py-1.5 font-medium text-fd-primary-foreground"
              : "rounded-md px-3 py-1.5 text-fd-muted-foreground hover:text-fd-foreground"
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Row(props: { label: string; value: string; href?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-col gap-1 border-t border-fd-border py-3 first:border-t-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-fd-muted-foreground sm:w-56 sm:shrink-0">
        {props.label}
      </span>
      <div className="flex min-w-0 items-center gap-2">
        <code className="truncate rounded bg-fd-secondary/50 px-2 py-1 font-mono text-xs">
          {props.value}
        </code>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(props.value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          className="shrink-0 rounded border border-fd-border px-2 py-1 text-xs text-fd-muted-foreground hover:text-fd-foreground"
        >
          {copied ? "Copied" : "Copy"}
        </button>
        {props.href ? (
          <a
            href={props.href}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded border border-fd-border px-2 py-1 text-xs text-fd-muted-foreground hover:text-fd-foreground"
          >
            Explorer
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function ContractExplorer() {
  const [family, setFamily] = useState<Family>("evm");
  const [env, setEnv] = useState<Env>("mainnet");
  const [chainId, setChainId] = useState<string>("base");

  const chains = EVM_CHAINS[env];
  const chain = useMemo(
    () => chains.find((c) => c.id === chainId) ?? chains[0],
    [chains, chainId],
  );
  const shared = EVM_SHARED[env];
  const stellar = STELLAR[env];

  const evmAddr = (a: string) => `${chain.explorer}/address/${a}`;
  const sorobanContract = (a: string) => `${stellar.explorer}/contract/${a}`;
  const sorobanAccount = (a: string) => `${stellar.explorer}/account/${a}`;

  return (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-4">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Segmented
          value={family}
          onChange={setFamily}
          options={[
            { value: "evm", label: "EVM" },
            { value: "stellar", label: "Stellar" },
          ]}
        />
        <Segmented
          value={env}
          onChange={setEnv}
          options={[
            { value: "mainnet", label: "Mainnet" },
            { value: "testnet", label: "Testnet" },
          ]}
        />
        {family === "evm" ? (
          <select
            value={chain.id}
            onChange={(e) => setChainId(e.target.value)}
            className="rounded-lg border border-fd-border bg-fd-secondary/40 px-3 py-1.5 text-sm"
          >
            {chains.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      {family === "evm" ? (
        <div>
          <div className="mb-2 flex flex-wrap gap-4 text-xs text-fd-muted-foreground">
            <span>EVM chain id: {chain.chainId}</span>
            <span>CCTP domain: {chain.domain}</span>
          </div>
          <Row
            label="TokenMessenger (burn)"
            value={shared.tokenMessenger}
            href={evmAddr(shared.tokenMessenger)}
          />
          <Row
            label="MessageTransmitter (mint)"
            value={shared.messageTransmitter}
            href={evmAddr(shared.messageTransmitter)}
          />
          <Row
            label="USDC (ERC20)"
            value={chain.usdc}
            href={evmAddr(chain.usdc)}
          />
        </div>
      ) : (
        <div>
          <div className="mb-2 flex flex-wrap gap-4 text-xs text-fd-muted-foreground">
            <span>CCTP domain: {stellar.domain}</span>
            <span>USDC decimals: 7</span>
          </div>
          <Row
            label="TokenMessenger (burn)"
            value={stellar.tokenMessenger}
            href={sorobanContract(stellar.tokenMessenger)}
          />
          <Row
            label="MessageTransmitter (mint)"
            value={stellar.messageTransmitter}
            href={sorobanContract(stellar.messageTransmitter)}
          />
          <Row
            label="CctpForwarder (mint and forward)"
            value={stellar.cctpForwarder}
            href={sorobanContract(stellar.cctpForwarder)}
          />
          <Row
            label="USDC (Stellar Asset Contract)"
            value={stellar.usdc}
            href={sorobanContract(stellar.usdc)}
          />
          <Row
            label="USDC issuer"
            value={stellar.issuer}
            href={sorobanAccount(stellar.issuer)}
          />
        </div>
      )}
    </div>
  );
}
