export const name="sports-handball";
export const id="dl_d4203fb71a2f623a0f74";
export const url=new URL("../icons/leisure/sports/sports-handball/sports-handball.svg?v=2fe3c32e2fe10096a092129d5aab5930807e316601156127f8654dc86cd176b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
