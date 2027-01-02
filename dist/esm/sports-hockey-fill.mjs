export const name="sports-hockey-fill";
export const id="dl_5919554826909ea0a597";
export const url=new URL("../icons/leisure/sports/sports-hockey/sports-hockey-fill.svg?v=468eb952d9687dc69141dcf08d251f494a29c3764fc4765d1a4742dc7daf9fbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
