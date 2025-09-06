import React, { useCallback, useEffect, useState } from 'react';

const Password = () => {
  const [length, setLength] = useState(8);
  const [pass, setPass] = useState('');
  const [num, setNum] = useState(false);
  const [character, setCharacter] = useState(false);

  const PasswordGenerator = useCallback(() => {
    let password = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (num) str += '0123456789';
    if (character) str += '!@#$%^&*()_+{}[]:><';

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      password += str.charAt(char);
    }

    setPass(password);
  }, [length, num, character]);

  const copyToClipboard = () => {
  if (pass) {
    navigator.clipboard.writeText(pass);
    alert("Password copied to clipboard!");
  }
};


  useEffect(() => {
    PasswordGenerator(); // generate password when inputs change
  }, [length, num, character, PasswordGenerator]);

  return (
    <>
      <div className="text-4xl font-extrabold text-center bg-gradient-to-br from-green-900 to-red-800 bg-clip-text text-transparent flex items-center justify-center mb-4">
        Password
      </div>

      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 via-yellow-100 to-green-200">
        <div className="bg-emerald-300 p-8 rounded-lg shadow-xl w-full max-w-md text-center space-y-4">
          <div className="text-xl font-semibold">Generated Password</div>

          <input
            className="w-full bg-amber-50 p-2 border border-black rounded-md text-center"
            type="text"
            value={pass}
            placeholder="enter password"
            readOnly
          />
          <div>
            <button onClick={copyToClipboard} className='bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded' >copy</button>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <label htmlFor="length" className="font-medium">
                Length: {length}
              </label>
              <input
                id="length"
                type="range"
                min={8}
                max={50}
                value={length}
                onChange={(e) => setLength(e.target.valueAsNumber)}
                className="w-2/3"
              />
            </div>

            <div className="flex justify-around">
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={num}
                  onChange={() => setNum((prev) => !prev)}
                />
                Numbers
              </label>

              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={character}
                  onChange={() => setCharacter((prev) => !prev)}
                />
                Characters
              </label>
            </div>

            <button
              onClick={PasswordGenerator}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Generate Again
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Password;
