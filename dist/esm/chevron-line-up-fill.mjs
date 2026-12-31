export const name="chevron-line-up-fill";
export const id="dl_14848388fa7e493c87eb";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-up/chevron-line-up-fill.svg?v=34ca1bd8545252898bcb3b78e5a8b6eec4a5ff4b11aec58d86fe8afc139b9407",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
