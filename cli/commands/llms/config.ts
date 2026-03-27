export const BASE_URL = "https://docs.sablier.com";
export const BUILD_DIR = "build";
export const SITE_TITLE = "Sablier Docs";
export const SITE_DESCRIPTION = "Documentation and guides for Sablier";

export const LLMS_TXT_ROOT_CONTENT = `Sablier docs is optimized for LLMs and AI assistants. Navigation tips:
- For subgraph APIs or Merkle APIs, use the "API" section.
- For deployment addresses and examples on using the contracts, use the "Guides" section.
- For contracts, use the "References" section.
- For FAQs, use the "Support" section.`;

export const SECTION_ORDER = [
  "concepts",
  "guides",
  "reference",
  "api",
  "apps",
  "solana",
  "support",
];

export const IGNORE_PATTERNS = [
  /^\/api\/.+\/graphql\/(envio|the-graph)\//,
  /^\/search$/,
  /^\/graphql-overview$/,
];

export const CUSTOM_LLM_FILES = [
  {
    description:
      "Merkle Airdrops is useful to distribute tokens to a large number of users efficiently.",
    filename: "llms-airdrops.txt",
    includePatterns: [
      /\/airdrops\//,
      /\/apps\/features\/airdrops/,
      /\/apps\/guides\//,
      /\/concepts\/airdrops/,
      /\/support\//,
    ],
    title: "Sablier Merkle Airdrops Documentation",
  },
  {
    description:
      "Sablier Flow is useful for payroll, grants, insurance premiums, loans interest and ESOPs.",
    filename: "llms-flow.txt",
    includePatterns: [/\/flow\//, /\/apps\/features\/payments/, /\/apps\/guides\//, /\/support\//],
    title: "Sablier Flow Documentation",
  },
  {
    description: "Sablier Lockup is useful for token vesting and airdrops.",
    filename: "llms-lockup.txt",
    includePatterns: [/\/lockup\//, /\/apps\/features\/vesting/, /\/apps\/guides\//, /\/support\//],
    title: "Sablier Lockup Documentation",
  },
  {
    filename: "llms-full.txt",
    includePatterns: [/.*/],
    title: "Sablier Full Documentation",
  },
];
