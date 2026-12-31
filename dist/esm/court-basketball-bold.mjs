export const name="court-basketball-bold";
export const id="dl_bfb705b1bc0c4fefbdc1";
export const url=new URL("../icons/leisure/sports/court-basketball/court-basketball-bold.svg?v=bdfbaf4e540d260ecca32b201ca5b38d5dd7ae18bf3364ca765aae7529fe27cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
