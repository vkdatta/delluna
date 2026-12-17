export const name="encrypted";
export const id="dl_f79be6f6ae07eea91725";
export const url=new URL("../icons/security/locks/encrypted/encrypted.svg?v=7290a80d5e15845ec8d32f219aaa03e4c75dc84823902455b3bf4578b7859358",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
