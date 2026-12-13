export const name="number-circle-one-bold";
export const id="dl_ac6f5cc601644354b1db";
export const url=new URL("../icons/math/numbers/number-circle-one/number-circle-one-bold.svg?v=be57c02e94740c9bc51efedf00b6d8ebb38a5b2eb91192658dbbeb206aec5111",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
