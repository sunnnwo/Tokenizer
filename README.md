# SunWoo42 (SW42) — Tokenizer Project

ERC-20 token built for the 42 school Tokenizer project.

**Network:** Ethereum Sepolia testnet  
**Contract address:** `0x138Df6FDA72204E6D364E8A4ED155D5ab96119cc`  
**Explorer:** [Blockscout](https://eth-sepolia.blockscout.com/address/0x138Df6FDA72204E6D364E8A4ED155D5ab96119cc)

---

## Repository Structure

```
.
├── README.md             # this file
├── code/
│   └── contracts/
│       └── SunWoo42.sol  # ERC-20 token contract
├── deployment/
│   ├── contracts/
│   │   └── SunWoo42.sol  # Hardhat compilation source
│   ├── hardhat.config.ts # Hardhat configuration (Sepolia network, Etherscan verify)
│   ├── scripts/
│   │   └── deploy.ts     # deployment script
│   ├── test/
│   │   └── SunWoo42.ts   # unit tests
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example      # environment variable template
└── documentation/
    └── WHITEPAPER.md     # token documentation and whitepaper
```

---

## Choices and Rationale

### Blockchain: Ethereum (Sepolia testnet)
Ethereum is the most widely adopted smart-contract platform with the largest ecosystem of wallets, DEXes, and tooling. Sepolia is the current canonical Ethereum testnet, replacing Goerli, and is supported by all major node providers (Alchemy, Infura).

### Standard: ERC-20 + EIP-2612 (Permit)
ERC-20 is the universal fungible token standard — every wallet and DEX supports it out of the box. EIP-2612 (Permit) extends it to allow gasless approvals via off-chain signatures, which is now the industry best practice for DeFi integrations.

### Toolchain: Hardhat (TypeScript)
Hardhat offers a TypeScript-first developer experience, fast local testing via an in-process EVM, and a built-in Etherscan verification plugin. It is the most actively maintained Ethereum development framework.

### Library: OpenZeppelin Contracts
OpenZeppelin provides audited, production-grade ERC-20 implementations. Using their contracts minimizes the custom code surface and reduces security risk compared to writing the standard from scratch.

### Token Design: Fixed Supply, No Owner
The entire supply (1,000,000 SW42) is minted to the deployer at construction time. No `mint` function exists after deployment, and no owner role is retained. This makes the token fully trustless and censorship-resistant once deployed.

---

## Quick Start

```bash
cd deployment
npm install
cp .env.example .env        # add SEPOLIA_RPC_URL, PRIVATE_KEY, ETHERSCAN_API_KEY
npx hardhat test            # run unit tests
npx hardhat run scripts/deploy.ts --network sepolia
```

See [`documentation/WHITEPAPER.md`](documentation/WHITEPAPER.md) for full details.
