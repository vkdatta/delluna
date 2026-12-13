export const name="laptop-thin";
export const id="dl_9550a3190c2f45e5ae40";
export const url=new URL("../icons/devices/computers/laptop/laptop-thin.svg?v=93a829209d89458ccd5bc61bcf7c861e45ff2fd701f2108169aadae80eadefd4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
