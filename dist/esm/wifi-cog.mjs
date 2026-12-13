export const name="wifi-cog";
export const id="dl_924e752c066743e6bfd5";
export const url=new URL("../icons/mobile/wifi/wifi-cog/wifi-cog.svg?v=a694db1078a6e3749cf2ee44d15d32399ca6f16ced021c82a256f9c570d3867e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
