export const name="line-end-square";
export const id="dl_aa72330bb4672b80b2b9";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-end-square/line-end-square.svg?v=648d4856f8103d8a16a7d7b455a6951539fe1dc580c824c3514b1ca4497fae1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
