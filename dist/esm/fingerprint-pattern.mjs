export const name="fingerprint-pattern";
export const id="dl_03d43c10da864f87a9a8";
export const url=new URL("../icons/mobile/gestures-sensors/fingerprint-pattern/fingerprint-pattern.svg?v=a32dd91a8395603f3b722323df4092688b9adf1b5c30c232a6a4d74c35a7b0f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
