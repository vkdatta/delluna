export const name="360-duotone";
export const id="dl_59ba2b630c5844599990";
export const url=new URL("../icons/math/numbers/360/360-duotone.svg?v=e33bad5847edc53e1a0b10ec38344c54542a83f860aa363d319afe03ae5f6df7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
