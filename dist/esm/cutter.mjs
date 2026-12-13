export const name="cutter";
export const id="dl_189f0bcd2dc54b4cac73";
export const url=new URL("../icons/tools-energy/hand-tools/cutter/cutter.svg?v=c1328ec568760ea5f0481510feb1a61b9d17a40ddf6650c03edf750363f1acbc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
