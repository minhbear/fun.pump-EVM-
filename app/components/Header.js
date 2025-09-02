import { ethers } from "ethers";

function Header({ account, setAccount }) {
  async function connectHandler() {
    // If multiple wallets are injected
    let provider;

    if (window.ethereum && window.ethereum.providers) {
      // Find the MetaMask provider
      provider = window.ethereum.providers.find((p) => p.isMetaMask);
    } else if (window.ethereum && window.ethereum.isMetaMask) {
      // Only MetaMask is installed
      provider = window.ethereum;
    }

    if (!provider) {
      alert("MetaMask not found. Please install it.");
      return;
    }

    try {
      const accounts = await provider.request({
        method: "eth_requestAccounts",
      });

      const account = ethers.getAddress(accounts[0]);
      setAccount(account);
    } catch (error) {
      console.error("User rejected connection", error);
    }
  }

  return (
    <header>
      <p className="brand">fun.pump</p>

      {account ? (
        <button onClick={connectHandler} className="btn--fancy">
          [ {account.slice(0, 6)}...{account.slice(-4)} ]
        </button>
      ) : (
        <button onClick={connectHandler} className="btn--fancy">
          [ connect ]
        </button>
      )}
    </header>
  );
}

export default Header;
