// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract Escrow {
    // Functions Order:
    //// constructor
    //// events
    //// receive
    //// fallback
    //// external
    //// public
    //// internal
    //// private
    //// view / pure
    //// test funcions

    // ─── Constructor ──────────────────────────────────────────────────────────

    constructor() {
        i_owner = msg.sender;
    }

    // ─── events  ────────────────────────────────────────────────────────────────

    event Funding(address sender, uint256 amount);
    event Withdraw(address reciever, uint256 amount);
    event DealMade(address seller, address buyer, uint256 amount, uint256 indexed nonce);
    event DealIsVerified(address sender);
    event DealIsDeclined(address sender);
    event StorageUpdate(address sender);
    event Error(string Reason);
    // ─── Types ────────────────────────────────────────────────────────────────

    struct Deal {
        address buyer;
        address seller;
        uint256 price;
        uint256 nonce;
    }
    // ─── State Variables ──────────────────────────────────────────────────────

    address public immutable i_owner;
    bool public s_locked;
    Deal[] public s_deals;
    address[] private s_funders;
    mapping(address => uint256) private s_addressToAmountFunded;
    mapping(uint256 => bool) private s_lock;

    // ─── fallback ───────────────────────────────────────────────────────────────

    error Escrow__WithDrawFailed(string error);
    error Escrow_FundingFailed(string error);
    error Escrow__WrongFundingAmount(string error);
    error Escrow__SenderNotOwner(string error);
    error Escrow__Locked(string error);
    error Escrow_IncorrectUser(string error);

    // ─── Modifiers ────────────────────────────────────────────────────────────


    modifier OnlyBuyer(uint256 nonce) {
        if (!GetSeller(nonce)) {
        emit Error("You are not the seller");
        revert Escrow_IncorrectUser("You are not the seller");

        }
        _;
    }

    modifier notLocked(bool check) {
        if (!check) revert Escrow__Locked("The buyer hasn't verified the deal");
        _;
    }

    // ───  public  ────────────────────────────────────────────────────────────

    function makeDeal(address seller, address buyer, uint256 price, uint256 nonce) public{
        Deal memory deal = Deal({seller: seller, buyer: buyer, price: price, nonce: nonce});
        nonce += 1;
        s_deals.push(deal);
        emit DealMade(seller, buyer, price, nonce);
    }

    function fund(uint256 nonce) public payable OnlyBuyer(nonce) {
        for (uint256 i = 0; i < s_deals.length; i++) {
            if (nonce == s_deals[i].nonce) {
                if (msg.value != s_deals[i].price) {
                    revert Escrow__WrongFundingAmount("This is not the amount agreed upon");
                }
                s_lock[nonce] = true;
                s_addressToAmountFunded[msg.sender] += msg.value;
                s_funders.push(msg.sender);
                emit Funding(msg.sender, msg.value);
            }
        }
    }

    function verify(uint256 nonce) public OnlyBuyer(nonce) {
        s_lock[nonce] = false;
        emit DealIsVerified(msg.sender);
    }

    function decline(uint256 nonce) public OnlyBuyer(nonce) {
        for (uint256 i = 0; i < s_deals.length; i++) {
            if (nonce == s_deals[i].nonce) {
                s_addressToAmountFunded[s_deals[i].buyer] = 0;
                UpdateStorage(i, s_deals[i].buyer, nonce);
                (bool success,) = msg.sender.call{value: s_deals[i].price}("");
                if (!success) revert Escrow__WithDrawFailed("Failed to decline your deal");
                emit DealIsDeclined(msg.sender);
                break;
            }
        }
    }

    function withdraw(uint256 nonce) public notLocked(GetLockPhase(nonce)) {
        for (uint256 i = 0; i < s_deals.length; i++) {
            if (nonce == s_deals[i].nonce) {
                if (msg.sender != s_deals[i].seller) revert Escrow_IncorrectUser("You are not the seller");
                UpdateStorage(i, s_deals[i].buyer, nonce);
                (bool success,) = msg.sender.call{value: s_deals[i].price}("");
                if (!success) revert Escrow__WithDrawFailed("Failed to withdraw");
                emit Withdraw(msg.sender, s_deals[i].price);
                break;
            }
        }
    }

    // ─── private ────────────────────────────────────────────────────────────

    function UpdateStorage(uint256 index, address buyer, uint256 nonce) private {
        if (s_deals.length == 1) {
            delete s_addressToAmountFunded[msg.sender];
            delete s_lock[nonce];
            s_deals.pop();
        }
        else {
            for (uint256 i = index; i < s_deals.length - 1; i++) {
                s_deals[i] = s_deals[i + 1];
            }
            s_deals.pop();
            delete s_addressToAmountFunded[msg.sender];
            delete s_lock[nonce];
        }
        emit StorageUpdate(buyer);
    }

    // ─── View Functions ───────────────────────────────────────────────────────

    function getDepositAmount(address sender) public view returns (uint256) {
        return s_addressToAmountFunded[sender];
    }

    function GetLockPhase(uint256 nonce) public view returns (bool) {
        return s_lock[nonce];
    }

    function GetSeller(uint256 nonce) public view returns (bool) {
        for (uint256 i = 0; i < s_deals.length; i++) {
            if (nonce == s_deals[i].nonce) {
                if (msg.sender == s_deals[i].seller) {
                    return true;
                }
            }
        }
        return false;
    }

    function GetuersDeals() public view returns (Deal[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < s_deals.length; i++){
            if (msg.sender == s_deals[i].buyer || msg.sender == s_deals[i].seller) {
                count++;
            }
        }
        Deal[] memory allDeals = new Deal[](count);
        uint256 idx = 0;
        for (uint256 i = 0; i < s_deals.length; i++) {
            if (msg.sender == s_deals[i].buyer || msg.sender == s_deals[i].seller) {
                allDeals[idx] = s_deals[i];
                idx++;
            }
        }
        return allDeals;
    }

    // ─── Test Function ───────────────────────────────────────────────────────

    function getDealListSize() public view returns (uint256) {
        return s_deals.length;
    }
}
