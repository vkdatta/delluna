export const name="number-circle-four-bold";
export const id="dl_bfef25aa97a24e7399fc";
export const url=new URL("../icons/math/numbers/number-circle-four/number-circle-four-bold.svg?v=89cbe7669f7e020259affa4fa0cedd218794f96781fdbf3ef25e6b8c5b6202fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
