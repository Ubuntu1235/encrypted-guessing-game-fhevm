export function waitForSdk(timeout = 8000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    (function check() {
      if (window.relayerSdk) return resolve(window.relayerSdk);
      if (Date.now() - start > timeout) return reject(new Error("relayerSdk not found"));
      setTimeout(check, 100);
    })();
  });
}
