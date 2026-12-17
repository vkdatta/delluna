export const name="chess_king-fill";
export const id="dl_47cf87d6a48d4fe5a41f";
export const url=new URL("../icons/icons/chess_king/chess_king-fill.svg?v=5ee729b1723df53051c59114aa3b1d85acdf23ceb260fd02bdd19a7c3b6acef1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
