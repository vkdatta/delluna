export const name="cooking";
export const id="dl_08e5d71e31156bf134ee";
export const url=new URL("../icons/smart-home/appliances-kitchen/cooking/cooking.svg?v=42173c1f5cb9f2e0a8467ce83ca8f49c56b1925599acf8e321f92ecd17e6beb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
