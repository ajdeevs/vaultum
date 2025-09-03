import { useRef, useState, useEffect } from "react";
import { HDNodeWallet } from "ethers/wallet";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";
import * as bip39 from "bip39";
import { derivePath } from "ed25519-hd-key";
import { useNavigate } from "react-router-dom";

type Network = "sol" | "eth";
const Wallets = () => {
  const [mnemonic, setMnemonic] = useState<string>("");
  const [network, setNetwork] = useState<Network>("sol");
  const [wallets, setWallets] = useState<any>({
    solCount: 0,
    ethCount: 0,
    solWallets: [],
    ethWallets: [],
  });

  const navigate = useNavigate();
  const firstRun = useRef(true);

  useEffect(() => {
    const m = localStorage.getItem("mnemonic");
    if (!m) {
      navigate("/newseed");
    }
    setMnemonic(localStorage.getItem("mnemonic") || "");

    const savedWallets = localStorage.getItem("wallets");
    if (savedWallets) {
      setWallets(JSON.parse(savedWallets));
    }
  }, []);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false; // skip the first run
      return;
    }
    localStorage.setItem("wallets", JSON.stringify(wallets));
  }, [wallets]);

  return (
    <div>
      <select onChange={(e) => setNetwork(e.target.value as Network)}>
        <option value="sol">Solana</option>
        <option value="eth">Ethereum</option>
      </select>
      <button
        onClick={() => {
          const seed = bip39.mnemonicToSeedSync(mnemonic);
          if (network === "sol") {
            const derivatonPath = `m/44'/501'/${wallets.solCount}'/0'`;
            const derivedSeed = derivePath(
              derivatonPath,
              seed.toString("hex"),
            ).key;
            console.log(derivedSeed);

            const secretKey = nacl.sign.keyPair.fromSeed(
              //@ts-ignore
              new Uint8Array(derivedSeed),
            ).secretKey;

            const publicKey =
              Keypair.fromSecretKey(secretKey).publicKey.toBase58();

            console.log(publicKey);
            const wallet = {
              publicKey: publicKey,
              prvateKey: Keypair.fromSecretKey(secretKey).secretKey.toString(),
            };

            setWallets((prev) => ({
              ...prev,
              solCount: prev.solCount + 1,
              solWallets: [...prev.solWallets, wallet],
            }));
          } else if (network === "eth") {
            const seed = bip39.mnemonicToSeedSync(mnemonic);

            const hdNode = HDNodeWallet.fromSeed(seed);
            const derivatonPath = `m/44'/60'/${wallets.ethCount}'/0'`;
            const childNode = hdNode.derivePath(derivatonPath);

            setWallets((prev) => ({
              ...prev,
              ethCount: prev.ethCount + 1,
              ethWallets: [...prev.ethWallets, childNode],
            }));
          }
        }}
      >
        Add Wallet
      </button>
      {network === "sol" &&
        wallets.solWallets.map((wallet, index) => {
          return <div key={index}>{wallet.publicKey}</div>;
        })}

      {network === "eth" &&
        wallets.ethWallets.map((wallet, index) => {
          return <div key={index}>{wallet.address}</div>;
        })}
    </div>
  );
};

export default Wallets;
