// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title JESUS — Compra. Condividi. Amen.
/// @notice Regole applicate dal contratto sugli scambi con la coppia DEX (`pair`):
///  1. La Creazione: 777.777.777 token, nessuna nuova emissione.
///  2. Ama il prossimo: acquisto minimo 7 JESUS; 3 JESUS di ogni acquisto vanno a chi ha comprato prima.
///  3. Le Ore Sacre: si vende alla coppia solo 03:00-03:07 e 07:00-07:07 UTC.
contract Jesus is ERC20, Ownable {
    uint256 public constant MIN_BUY = 7 ether;
    uint256 public constant GIFT = 3 ether;
    uint256 public constant WINDOW = 7 minutes;

    address public pair;
    address public lastBuyer;

    error OutsideHolyHours();
    error BuyTooSmall();

    event Blessing(address indexed from, address indexed to, uint256 amount);

    constructor() ERC20("Jesus", "JESUS") Ownable(msg.sender) {
        _mint(msg.sender, 777_777_777 ether);
    }

    /// @notice Imposta una sola volta la coppia DEX (es. JESUS/WETH su Uniswap V2).
    function setPair(address pair_) external onlyOwner {
        require(pair == address(0) && pair_ != address(0), "pair already set");
        pair = pair_;
    }

    function isHolyHour(uint256 ts) public pure returns (bool) {
        uint256 t = ts % 1 days;
        return (t >= 3 hours && t < 3 hours + WINDOW) || (t >= 7 hours && t < 7 hours + WINDOW);
    }

    function _update(address from, address to, uint256 value) internal override {
        // shortcut: the owner is exempt so it can add liquidity; renounceOwnership() removes the exemption.
        if (pair == address(0) || from == owner() || to == owner()) {
            return super._update(from, to, value);
        }
        if (to == pair && !isHolyHour(block.timestamp)) revert OutsideHolyHours();
        if (from == pair) {
            if (value < MIN_BUY) revert BuyTooSmall();
            address prev = lastBuyer;
            lastBuyer = to;
            if (prev != address(0) && prev != to) {
                super._update(from, prev, GIFT);
                emit Blessing(to, prev, GIFT);
                return super._update(from, to, value - GIFT);
            }
        }
        super._update(from, to, value);
    }
}
