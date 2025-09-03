import { useEffect, useState } from "react";
import { generateMnemonic } from "bip39";
import { useNavigate } from "react-router-dom";

const NewSeed = () => {
  const [mnemonic, setMnemonic] = useState<string>("");
  const router = useNavigate();

  if (mnemonic.length === 0) {
    return (
      <div>
        <button
          onClick={() => {
            const mnemonicStr = generateMnemonic();
            localStorage.setItem("mnemonic", mnemonicStr);
            setMnemonic(mnemonicStr);
          }}
        >
          Generate Mnemonic
        </button>
      </div>
    );
  } else {
    return (
      <div>
        <div className="blur-sm hover:blur-none grid grid-cols-4">
          {mnemonic.split(" ").map((word, index) => {
            return <div key={index}>{word}</div>;
          })}
        </div>
        <button>Copy</button>

        <button
          onClick={() => {
            router("/wallets");
          }}
        >
          Go to wallets
        </button>
      </div>
    );
  }
};

export default NewSeed;
