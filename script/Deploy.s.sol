// SPDX-License-Identifier: MIT

pragma solidity ^0.8.18;

import {Script} from "forge-std/Script.sol";
import {Escrow} from "../src/Escrow.sol";

contract EscrowSetUp is Script {
    function run() public returns (Escrow) {
        vm.startBroadcast();
        Escrow escrow = new Escrow();
        vm.stopBroadcast();
        return escrow;
    }
}
