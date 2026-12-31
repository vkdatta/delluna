export const name="code-block-bold";
export const id="dl_e56f6f8d07ab47df890b";
export const url=new URL("../icons/development/code/code-block/code-block-bold.svg?v=ee11e03e6a6c72b017f44e933310fde46e3668cdc7d16356df9094ad18c69bd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
