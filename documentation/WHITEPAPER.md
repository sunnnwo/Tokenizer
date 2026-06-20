# SunWoo42 (SW42) — Token Documentation

## Overview

**SunWoo42** (ticker: **SW42**) is an ERC-20 token deployed on the Ethereum Sepolia testnet.
It is built for the 42 school Tokenizer project.

---

## Token Details

| Property         | Value                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------- |
| Name             | SunWoo42                                                                                            |
| Symbol / Ticker  | SW42                                                                                                |
| Standard         | ERC-20 + EIP-2612 (Permit)                                                                          |
| Blockchain       | Ethereum (Sepolia testnet)                                                                          |
| Decimals         | 18                                                                                                  |
| Total Supply     | 1,000,000 SW42                                                                                      |
| Contract Address | `0x138Df6FDA72204E6D364E8A4ED155D5ab96119cc`                                                        |
| Explorer Link    | [Blockscout](https://eth-sepolia.blockscout.com/address/0x138Df6FDA72204E6D364E8A4ED155D5ab96119cc) |

---

## Smart Contract Features

### ERC-20 Standard

SunWoo42 follows the [EIP-20](https://eips.ethereum.org/EIPS/eip-20) standard, which defines:

- `transfer` / `transferFrom` — move tokens between addresses
- `approve` / `allowance` — delegate spending to another address
- `balanceOf` / `totalSupply` — query balances and supply

### ERC20Permit (EIP-2612)

The contract extends ERC20 with [EIP-2612](https://eips.ethereum.org/EIPS/eip-2612) **Permit**:

- Holders can approve a spender via an **off-chain signature** (no on-chain `approve` tx needed).
- Reduces gas costs and improves UX in DeFi integrations.

### Fixed Supply

- The entire supply is minted **once** at deploy time to the deployer's address.
- No `mint` function is exposed after deployment — supply is permanently capped at 1,000,000 SW42.
- No admin or owner role is retained; the contract is trustless once deployed.

---

## Security

| Concern           | Mitigation                                             |
| ----------------- | ------------------------------------------------------ |
| Unlimited minting | No `mint` function post-deploy; supply is fixed        |
| Owner privilege   | No `Ownable` — fully decentralized after deployment    |
| Reentrancy        | OpenZeppelin ERC20 follows checks-effects-interactions |
| Permit replay     | EIP-2612 nonces prevent signature reuse                |

---

## How to Use

### Transfer tokens

```solidity
// Transfer 100 SW42 to another address
token.transfer(recipientAddress, 100 * 10**18);
```

### Approve and spend

```solidity
// Allow a DeFi contract to spend 50 SW42 on your behalf
token.approve(spenderAddress, 50 * 10**18);
```

### Gasless approval via Permit

```js
// Sign off-chain, then submit signature via the permit() function
token.permit(owner, spender, value, deadline, v, r, s);
```

---

## Deployment Instructions

See [`../deployment/`](../deployment/) for all deployment files.

```bash
cd deployment
npm install
cp .env.example .env       # fill in SEPOLIA_RPC_URL, PRIVATE_KEY, ETHERSCAN_API_KEY
npx hardhat test           # run unit tests
npx hardhat run scripts/deploy.ts --network sepolia
```

### Verify on Etherscan

```bash
npx hardhat verify --network sepolia <DEPLOYED_ADDRESS> 1000000000000000000000000
```

---

## Technology Choices

| Choice       | Reason                                                               |
| ------------ | -------------------------------------------------------------------- |
| Ethereum     | Most widely supported EVM chain; Sepolia is the standard testnet     |
| ERC-20       | Universal fungible token standard; supported by every wallet & DEX   |
| Hardhat      | TypeScript-native, excellent testing UX, built-in Etherscan verify   |
| OpenZeppelin | Battle-tested, audited contract library; reduces custom code surface |
| EIP-2612     | Modern UX improvement; enables gasless approvals                     |
