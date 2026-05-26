'use strict';

const DEFAULT_ADDRESS = '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512';
const ANVIL_CHAIN_ID = 31337n;

const ABI = [
  {
    "type": "constructor",
    "inputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "GetLockPhase",
    "inputs": [
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "GetSeller",
    "inputs": [
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "GetuersDeals",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "tuple[]",
        "internalType": "struct Escrow.Deal[]",
        "components": [
          {
            "name": "buyer",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "seller",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "price",
            "type": "uint256",
            "internalType": "uint256"
          },
          {
            "name": "nonce",
            "type": "uint256",
            "internalType": "uint256"
          }
        ]
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "decline",
    "inputs": [
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "fund",
    "inputs": [
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "payable"
  },
  {
    "type": "function",
    "name": "getDealListSize",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "getDepositAmount",
    "inputs": [
      {
        "name": "sender",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "i_owner",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "makeDeal",
    "inputs": [
      {
        "name": "seller",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "buyer",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "price",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "s_deals",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "buyer",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "seller",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "price",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "s_locked",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "verify",
    "inputs": [
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "withdraw",
    "inputs": [
      {
        "name": "nonce",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "event",
    "name": "DealIsDeclined",
    "inputs": [
      {
        "name": "sender",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "DealIsVerified",
    "inputs": [
      {
        "name": "sender",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "DealMade",
    "inputs": [
      {
        "name": "seller",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "buyer",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "amount",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      },
      {
        "name": "nonce",
        "type": "uint256",
        "indexed": true,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Error",
    "inputs": [
      {
        "name": "Reason",
        "type": "string",
        "indexed": false,
        "internalType": "string"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Funding",
    "inputs": [
      {
        "name": "sender",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "amount",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "StorageUpdate",
    "inputs": [
      {
        "name": "sender",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Withdraw",
    "inputs": [
      {
        "name": "reciever",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "amount",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "error",
    "name": "Escrow_FundingFailed",
    "inputs": [
      {
        "name": "error",
        "type": "string",
        "internalType": "string"
      }
    ]
  },
  {
    "type": "error",
    "name": "Escrow_IncorrectUser",
    "inputs": [
      {
        "name": "error",
        "type": "string",
        "internalType": "string"
      }
    ]
  },
  {
    "type": "error",
    "name": "Escrow__Locked",
    "inputs": [
      {
        "name": "error",
        "type": "string",
        "internalType": "string"
      }
    ]
  },
  {
    "type": "error",
    "name": "Escrow__SenderNotOwner",
    "inputs": [
      {
        "name": "error",
        "type": "string",
        "internalType": "string"
      }
    ]
  },
  {
    "type": "error",
    "name": "Escrow__WithDrawFailed",
    "inputs": [
      {
        "name": "error",
        "type": "string",
        "internalType": "string"
      }
    ]
  },
  {
    "type": "error",
    "name": "Escrow__WrongFundingAmount",
    "inputs": [
      {
        "name": "error",
        "type": "string",
        "internalType": "string"
      }
    ]
  }
];

// ── State ──────────────────────────────────────────────────────────────────
let web3 = null;
let contract = null;
let account = null;

// ── DOM refs ───────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const connectBtn = $('connect-btn');
const accountBadge = $('account-badge');
const networkWarn = $('network-warning');
const statusBar = $('status-bar');
const loadBtn = $('load-btn');
const contractInput = $('contract-address');
const refreshBtn = $('refresh-btn');
const dealsList = $('deals-list');
const makeDealBtn = $('make-deal-btn');
const fundBtn = $('fund-btn');
const verifyBtn = $('verify-btn');
const declineBtn = $('decline-btn');
const withdrawBtn = $('withdraw-btn');
const lockBtn = $('lock-btn');

// ── Helpers ────────────────────────────────────────────────────────────────
function showStatus(msg, type = 'info') {
  statusBar.textContent = msg;
  statusBar.className = `alert alert-${type}`;
  statusBar.classList.remove('hidden');
  if (type === 'success') setTimeout(() => statusBar.classList.add('hidden'), 5000);
}

function hideStatus() { statusBar.classList.add('hidden'); }

function shortAddr(addr) {
  return addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : '—';
}

function setActionButtons(enabled) {
  [makeDealBtn, fundBtn, verifyBtn, declineBtn, withdrawBtn, lockBtn, refreshBtn]
    .forEach(b => b.disabled = !enabled);
}

function weiToEth(wei) {
  return web3.utils.fromWei(String(wei), 'ether');
}

function ethToWei(eth) {
  return web3.utils.toWei(String(eth), 'ether');
}

// ── Wallet connection ──────────────────────────────────────────────────────
async function connectWallet() {
  if (!window.ethereum) {
    showStatus('MetaMask not detected. Please install it.', 'error');
    return;
  }

  try {
    web3 = new Web3(window.ethereum);
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    account = accounts[0];

    accountBadge.textContent = shortAddr(account);
    accountBadge.classList.remove('hidden');
    connectBtn.textContent = 'Connected';
    connectBtn.disabled = true;

    await checkNetwork();

    // Auto-load default contract
    contractInput.value = DEFAULT_ADDRESS;
    loadContract(DEFAULT_ADDRESS);

    showStatus('Wallet connected.', 'success');
  } catch (err) {
    showStatus(`Connection failed: ${err.message}`, 'error');
  }
}

async function checkNetwork() {
  const chainId = await web3.eth.getChainId();
  if (chainId !== ANVIL_CHAIN_ID) {
    networkWarn.classList.remove('hidden');
  } else {
    networkWarn.classList.add('hidden');
  }
}

// ── Contract loading ───────────────────────────────────────────────────────
function loadContract(addr) {
  addr = addr || contractInput.value.trim();
  if (!web3) { showStatus('Connect your wallet first.', 'error'); return; }
  if (!web3.utils.isAddress(addr)) { showStatus('Invalid contract address.', 'error'); return; }

  contract = new web3.eth.Contract(ABI, addr);
  setActionButtons(true);
  showStatus(`Contract loaded at ${addr}`, 'success');
  refreshDeals();
}

// ── Deals rendering ────────────────────────────────────────────────────────
async function refreshDeals() {
  if (!contract || !account) return;
  dealsList.innerHTML = '<p class="muted">Loading…</p>';

  try {
    const deals = await contract.methods.GetuersDeals().call({ from: account });
    if (!deals.length) {
      dealsList.innerHTML = '<p class="muted">No deals found for your address.</p>';
      return;
    }

    // Fetch lock status for all deals in parallel
    const locks = await Promise.all(
      deals.map(d => contract.methods.GetLockPhase(d.nonce).call())
    );

    dealsList.innerHTML = '';
    deals.forEach((deal, i) => {
      const isSeller = deal.seller.toLowerCase() === account.toLowerCase();
      const isBuyer = deal.buyer.toLowerCase() === account.toLowerCase();
      const roleLabel = (isBuyer && isSeller) ? 'Buyer & Seller'
        : isBuyer ? 'Buyer'
          : 'Seller';
      const roleClass = (isBuyer && isSeller) ? 'role-both'
        : isBuyer ? 'role-buyer'
          : 'role-seller';
      const locked = locks[i];

      const card = document.createElement('div');
      card.className = 'deal-card';
      card.innerHTML = `
        <div class="deal-header">
          <span class="deal-nonce">Deal #${deal.nonce}</span>
          <span class="deal-role ${roleClass}">${roleLabel}</span>
          <span class="lock-badge ${locked ? 'lock-locked' : 'lock-unlocked'}">
            ${locked ? 'Funded / Locked' : 'Unlocked'}
          </span>
        </div>
        <div class="deal-row">Seller &nbsp;<span>${deal.seller}</span></div>
        <div class="deal-row">Buyer &nbsp;&nbsp;<span>${deal.buyer}</span></div>
        <div class="deal-price">${weiToEth(deal.price)} ETH</div>
      `;
      dealsList.appendChild(card);
    });
  } catch (err) {
    dealsList.innerHTML = `<p class="muted" style="color:var(--danger)">Error: ${err.message}</p>`;
  }
}

// ── Transactions ───────────────────────────────────────────────────────────
async function sendTx(label, fn) {
  showStatus(`${label}: sending transaction…`, 'info');
  try {
    const receipt = await fn();
    showStatus(`${label}: confirmed in block ${receipt.blockNumber}.`, 'success');
    await refreshDeals();
  } catch (err) {
    const msg = extractRevertReason(err);
    showStatus(`${label} failed: ${msg}`, 'error');
  }
}

function extractRevertReason(err) {
  // web3.js v4 wraps revert reasons differently; try several paths
  if (err.innerError?.message) return err.innerError.message;
  if (err.data?.message) return err.data.message;
  if (err.message) return err.message;
  return String(err);
}

// Make Deal
makeDealBtn.addEventListener('click', async () => {
  const buyer = $('md-buyer').value.trim();
  const seller = $('md-seller').value.trim();
  const price = $('md-price').value;
  const nonce = $('md-nonce').value;

  if (!web3 || !contract) { showStatus('Connect your wallet and load the contract first.', 'error'); return; }
  if (!web3.utils.isAddress(buyer) || !web3.utils.isAddress(seller)) {
    showStatus('Invalid buyer or seller address.', 'error'); return;
  }
  if (!price || !nonce) { showStatus('Fill in price and nonce.', 'error'); return; }

  await sendTx('Make Deal', () =>
    contract.methods.makeDeal(seller, buyer, ethToWei(price), nonce)
      .send({ from: account })
  );
});

// Fund
fundBtn.addEventListener('click', async () => {
  if (!web3 || !contract) { showStatus('Connect your wallet and load the contract first.', 'error'); return; }
  const nonce = $('fund-nonce').value;
  const amount = $('fund-amount').value;
  if (!nonce || !amount) { showStatus('Fill in nonce and amount.', 'error'); return; }
  let data = await sendTx('Fund', () =>
    contract.methods.fund(nonce)
      .send({ from: account, value: ethToWei(amount) })
  );
});

// Verify
verifyBtn.addEventListener('click', async () => {
  if (!web3 || !contract) { showStatus('Connect your wallet and load the contract first.', 'error'); return; }
  const nonce = $('verify-nonce').value;
  if (!nonce) { showStatus('Enter a nonce.', 'error'); return; }

  await sendTx('Verify', () =>
    contract.methods.verify(nonce).send({ from: account })
  );
});

// Decline
declineBtn.addEventListener('click', async () => {
  if (!web3 || !contract) { showStatus('Connect your wallet and load the contract first.', 'error'); return; }
  const nonce = $('decline-nonce').value;
  if (!nonce) { showStatus('Enter a nonce.', 'error'); return; }

  await sendTx('Decline', () =>
    contract.methods.decline(nonce).send({ from: account })
  );
});

// Withdraw
withdrawBtn.addEventListener('click', async () => {
  if (!web3 || !contract) { showStatus('Connect your wallet and load the contract first.', 'error'); return; }
  const nonce = $('withdraw-nonce').value;
  if (!nonce) { showStatus('Enter a nonce.', 'error'); return; }

  await sendTx('Withdraw', () =>
    contract.methods.withdraw(nonce).send({ from: account })
  );
});

// Check Lock Phase
lockBtn.addEventListener('click', async () => {
  if (!web3 || !contract) { showStatus('Connect your wallet and load the contract first.', 'error'); return; }
  const nonce = $('lock-nonce').value;
  if (!nonce) { showStatus('Enter a nonce.', 'error'); return; }

  try {
    const locked = await contract.methods.GetLockPhase(nonce).call();
    const result = $('lock-result');
    result.textContent = `Nonce ${nonce}: ${locked ? 'LOCKED (funded)' : 'UNLOCKED'}`;
    result.classList.remove('hidden');
  } catch (err) {
    showStatus(`Check failed: ${err.message}`, 'error');
  }
});

// ── Event listeners ────────────────────────────────────────────────────────
connectBtn.addEventListener('click', connectWallet);
loadBtn.addEventListener('click', () => loadContract(contractInput.value.trim()));
refreshBtn.addEventListener('click', refreshDeals);

// MetaMask account / chain changes
if (window.ethereum) {
  window.ethereum.on('accountsChanged', accounts => {
    account = accounts[0] || null;
    if (account) {
      accountBadge.textContent = shortAddr(account);
      refreshDeals();
    } else {
      accountBadge.classList.add('hidden');
      connectBtn.disabled = false;
      connectBtn.textContent = 'Connect Wallet';
      setActionButtons(false);
    }
  });

  window.ethereum.on('chainChanged', () => {
    checkNetwork();
    refreshDeals();
  });
}

// ── Secure nonce generation ────────────────────────────────────────────────
function generateNonce() {
  // 6 secure random bytes → 48-bit unsigned integer (fits uint256, stays human-readable)
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return (buf[0] % 90000 + 10000).toString();
}

function regenNonce() {
  $('md-nonce').value = generateNonce();
}

$('regen-nonce-btn').addEventListener('click', regenNonce);

// ── Init ───────────────────────────────────────────────────────────────────
$('default-addr').textContent = DEFAULT_ADDRESS;
regenNonce();
