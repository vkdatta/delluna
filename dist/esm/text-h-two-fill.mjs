export const name="text-h-two-fill";
export const id="dl_bdcf7eea271807ca6604";
export const url=new URL("../icons/text-editing/headings-fonts/text-h-two/text-h-two-fill.svg?v=03c2fc83839bd4037294e2b1a3d8c3cbaf2671039995b1f9d2e6983a181a1bc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
