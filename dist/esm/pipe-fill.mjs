export const name="pipe-fill";
export const id="dl_fc3359c44fa84983a0a5";
export const url=new URL("../icons/tools-energy/hand-tools/pipe/pipe-fill.svg?v=035105b9452ef631787f4cc0de13d168d01910d8c72c115fad2304619b22252f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
