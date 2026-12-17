export const name="tote-simple-thin";
export const id="dl_f88d29a4e76f996db2c9";
export const url=new URL("../icons/smart-home/doors-windows-furniture/tote-simple/tote-simple-thin.svg?v=54cfc6b983e3cb2728ee78f410cbadac26a45af205e8f9bfcb82a48fb843cfaf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
