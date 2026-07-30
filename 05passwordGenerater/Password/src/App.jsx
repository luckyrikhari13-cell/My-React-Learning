import { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += "`~!@#$%^&*()-_=+[{]}\\|;:'";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str[randomIndex];
    }

    setPassword(pass);
  }, [length, numberAllowed, characterAllowed]);

  const copyTextToClipboard = useCallback(()=>{
    window.navigator.clipboard.writeText(password)
  },[password])
  
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-5"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600')",
      }}
    >
      <div className="w-full max-w-lg rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
           Password Generator
        </h1>

        {/* Password Input */}

        <div className="flex overflow-hidden rounded-xl shadow-lg mb-8">

          <input
            type="text"
            value={password}
            readOnly
            placeholder="Generated Password"
            className="
              w-full
              px-4
              py-3
              bg-white/20
              text-white
              placeholder-gray-300
              outline-none
            "
          />

          <button
            onClick={copyTextToClipboard}
            className="
              bg-blue-600
              hover:bg-blue-700
              transition
              duration-300
              text-white
              font-semibold
              px-6
              cursor-pointer
            "
          >
            Copy
          </button>
        </div>

        <div className="space-y-6">

          {/* Length */}

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-white font-medium">
                Password Length
              </label>

              <span className="text-orange-400 font-bold">
                {length}
              </span>
            </div>

            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="
                w-full
                cursor-pointer
                accent-blue-500
              "
            />
          </div>

          {/* Checkboxes */}

          <div className="flex justify-between">

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                id="numberInput"
                checked={numberAllowed}
                onChange={() =>
                  setNumberAllowed((prev) => !prev)
                }
                className="
                  w-5
                  h-5
                  cursor-pointer
                  accent-blue-500
                "
              />

              <label
                htmlFor="numberInput"
                className="text-white select-none cursor-pointer"
              >
                Numbers
              </label>

            </div>

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                id="characterInput"
                checked={characterAllowed}
                onChange={() =>
                  setCharacterAllowed((prev) => !prev)
                }
                className="
                  w-5
                  h-5
                  cursor-pointer
                  accent-blue-500
                "
              />

              <label
                htmlFor="characterInput"
                className="text-white select-none cursor-pointer"
              >
                Symbols
              </label>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default App;