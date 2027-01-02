export const name="apparel-fill";
export const id="dl_d5b797eef84bbb019151";
export const url=new URL("../icons/leisure/fashion/apparel/apparel-fill.svg?v=4ba3be9ff512fe7eee4e825847f0f0ae1e4ad7b0bb17cfc3b12d8232e4185c19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
