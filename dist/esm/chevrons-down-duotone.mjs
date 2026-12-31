export const name="chevrons-down-duotone";
export const id="dl_3699c6adfc3143958f84";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down/chevrons-down-duotone.svg?v=fbf4a521c59d5d34bce9a9b2f51e3771200f316e86057eec7e38b5ed70817689",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
