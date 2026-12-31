export const name="microsoft-word-logo-bold";
export const id="dl_9558eac3c4c34cbe8556";
export const url=new URL("../icons/brands/logos/microsoft-word-logo/microsoft-word-logo-bold.svg?v=fa0ee0b95579f0287a7c23f4915d6169fd5da72e6f791d1fb7a69d67a94d7f56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
