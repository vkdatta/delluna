export const name="hockey-bold";
export const id="dl_e7ef5ec76a634dcf8b66";
export const url=new URL("../icons/leisure/sports/hockey/hockey-bold.svg?v=883759ff355fd4456e472b6aafe17ec23f20f3f112e28b1fef5abc104fb72069",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
