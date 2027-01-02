export const name="chevrons-right";
export const id="dl_54b3e7b6a63e467e9b28";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right/chevrons-right.svg?v=e7d4fdf85e20f0ba7b7a1d4836bd95afa45d50c330b875f4bb8d5b7773a6b60a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
