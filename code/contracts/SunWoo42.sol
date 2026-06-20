// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

// OpenZeppelin ERC20 standard implementation
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
// ERC20Permit adds gasless approval via EIP-2612 signatures
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

/**
 * @title SunWoo42
 * @notice ERC-20 token with a fixed supply and EIP-2612 permit support.
 *         Deployed on the Ethereum Sepolia testnet.
 *         Ticker: SW42  |  Decimals: 18 (ERC20 default)
 *
 * Token name contains "42" as required by the project specification.
 *
 * Security notes:
 *   - Supply is minted once at deploy time to the deployer address.
 *     No mint function is exposed afterward, so the supply is immutable.
 *   - ERC20Permit (EIP-2612) lets holders sign off-chain approvals,
 *     eliminating the need for a separate on-chain approve transaction.
 *   - No owner / admin role is retained after deployment; the contract
 *     is fully decentralized once live.
 */
contract SunWoo42 is ERC20, ERC20Permit {
    /**
     * @param initialSupply Total tokens minted to the deployer (wei units, 18 decimals).
     *                      Example: pass 1_000_000 * 10**18 for 1,000,000 SW42.
     */
    constructor(uint256 initialSupply)
        ERC20("SunWoo42", "SW42")         // token name and ticker symbol
        ERC20Permit("SunWoo42")           // domain separator for EIP-2612
    {
        // Mint the entire supply to the deployer; no further minting is possible
        _mint(msg.sender, initialSupply);
    }
}
