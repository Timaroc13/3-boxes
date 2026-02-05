# Terms and Conditions

**Last Updated: February 4, 2026**

## 1. Acceptance of Terms

By accessing and using the 3 Boxes game ("the Game"), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use the Game.

## 2. Description of Service

3 Boxes is a blockchain-based probability game deployed on the Base network. Players select one of three boxes and pay an entry fee in USDC for a chance to win prizes from the game vault.

## 3. Eligibility

- You must be at least 18 years old to use the Game
- You must comply with all applicable laws in your jurisdiction
- The Game may not be available in all jurisdictions
- You are solely responsible for determining whether your use of the Game is lawful

## 4. Game Mechanics

### Entry Fee
- Each play costs 5 USDC
- Payment is processed via smart contract on the Base blockchain
- All transactions are final and non-refundable

### Winning Outcomes
- **Grand Prize**: Win 85% of the vault balance (probability starts at 0.05%, increases to max 0.5%)
- **Partial Win**: Win between 5.05 and 100 USDC (if you select the winning box but don't hit Grand Prize)
- **Loss**: No payout (if you select a non-winning box)

### Rate Limiting
- Maximum 10 plays per hour per wallet address
- Enforced by smart contract

## 5. Risks and Disclaimers

### Financial Risk
- **THIS IS GAMBLING**: You can lose money
- The Game has a negative expected value for players
- Only play with money you can afford to lose
- Past performance does not guarantee future results

### Technical Risks
- Smart contracts are immutable and cannot be modified once deployed
- Blockchain transactions are irreversible
- Gas fees on the Base network are your responsibility
- Network congestion may affect transaction processing

### No Guarantees
- The Game is provided "AS IS" without warranties of any kind
- We do not guarantee continuous, uninterrupted, or error-free operation
- Vault balance may be depleted, making prizes unavailable

## 6. Mainnet Deployment with Experimental Randomness

**CRITICAL NOTICE**: This Game is deployed on **BASE MAINNET** but uses **EXPERIMENTAL-GRADE RANDOMNESS**.

### Randomness Implementation
The Game currently uses **deterministic randomness** based on on-chain data (block hash, timestamp, player address, game counters). This implementation:

- **IS NOT CRYPTOGRAPHICALLY SECURE** for production gambling applications
- Can be **predicted or manipulated** by sophisticated actors (miners, validators, MEV bots)
- Uses publicly available blockchain data that is known before transaction confirmation
- **Is suitable for testnet/demonstration purposes only**

### MEV (Miner Extractable Value) Risk
Due to deterministic randomness:
- Block producers may selectively include/exclude transactions based on predicted outcomes
- Sophisticated players could simulate outcomes before submitting transactions
- Winning outcomes could be front-run or back-run by MEV searchers
- The game outcome can be known before your transaction is confirmed

### Experimental Randomness Rationale
This Game uses testnet-grade randomness on mainnet because:
- **Chainlink VRF costs $1-7.50 per game** (20-150% of the 5 USDC entry fee)
- Operating costs would exceed revenue, making the Game unsustainable
- This is a hypercasual entertainment experiment, not a production gambling platform

### Use at Your Own Risk
- Do **NOT** deposit significant funds into this Game
- Treat any USDC in the vault as **experimental/at-risk capital**
- This Game is for **entertainment and learning purposes**
- Any winnings should be considered bonus/unexpected

### Future Mainnet Considerations
For a production mainnet version, the following would be required:
- Implementation of Chainlink VRF or equivalent verifiable randomness
- Increased entry fees to cover VRF operational costs (~10-15 USDC minimum)
- Professional security audits
- Regulatory compliance review
- Adequate insurance/reserve funds

## 7. Smart Contract

- The Game operates via smart contract at: `0xbE347EB04E7a3539a29e2E91fd0a115DbfC1faE0`
- View on Basescan: https://basescan.org/address/0xbE347EB04E7a3539a29e2E91fd0a115DbfC1faE0
- You are responsible for reviewing the contract code
- All game logic is transparent and verifiable on-chain
- Contract source code is available on Basescan

## 8. Wallet and Private Keys

- You are solely responsible for securing your wallet and private keys
- We never have access to your private keys
- Lost private keys cannot be recovered
- You are responsible for all activity from your wallet address

## 9. Prohibited Activities

You agree NOT to:
- Use the Game for money laundering or illegal activities
- Attempt to exploit bugs or vulnerabilities in the smart contract
- Use automated scripts or bots to play the Game
- Interfere with the proper functioning of the Game
- Violate any applicable laws or regulations

## 10. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW:
- We are not liable for any losses, damages, or claims arising from your use of the Game
- This includes loss of funds, data, profits, or any consequential damages
- Your sole remedy is to stop using the Game

## 11. Indemnification

You agree to indemnify and hold harmless the Game operators from any claims, damages, or expenses arising from:
- Your use of the Game
- Your violation of these Terms
- Your violation of any applicable laws

## 12. Changes to Terms

We reserve the right to modify these Terms at any time. Continued use of the Game after changes constitutes acceptance of the updated Terms.

## 13. Governing Law
applicable to blockchain-based applications. Users are responsible for compliance with their local laws and regulations. By using this Game, you agree to resolve disputes through the transparent on-chain mechanisms of the Base network
These Terms are governed by the laws of [Your Jurisdiction]. Any disputes shall be resolved in the courts of [Your Jurisdiction].

## 14. No Financial Advice

Nothing in the Game constitutes financial, investment, legal, or tax advice. Consult professionals before making financial decisions.

## 15. Admin Controls

The contract owner has the ability to:
- Pause and unpause the Game
- Seed the vault with additional USDC
- Withdraw vault funds (only when Game is paused, minimum 100 USDC must remain)
- Emergency drain (only after 30 days of inactivity)

## 16. Taxes

You are solely responsible for determining and paying any taxes applicable to your winnings or activity on the Game.

## 17. Entire Agreement

These Terms constitute the entire agreement between you and the Game operators regarding your use of the Game.

## 18. Contact

For questions about these Terms, please contact: [Your Contact Information]

---

**BY USING THE GAME, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE BOUND BY THESE TERMS AND CONDITIONS.**
