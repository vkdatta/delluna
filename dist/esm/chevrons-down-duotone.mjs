export const name="chevrons-down-duotone";
export const id="dl_3699c6adfc3143958f84";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down/chevrons-down-duotone.svg?v=a52261c693b50b9961592933d9e9d9e5d927c9e258ef5d79b9bfcd10c8b8083a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
