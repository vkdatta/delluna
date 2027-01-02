export const name="key-visualizer-fill";
export const id="dl_4a6ce2ac2f5a4d2e2dbf";
export const url=new URL("../icons/security/keys-passwords/key-visualizer/key-visualizer-fill.svg?v=4d5c0c2b1b6805d3406bff42e6230e80f0d9d2cfa1cccfee5448f5354eed76d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
