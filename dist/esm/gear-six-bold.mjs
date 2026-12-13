export const name="gear-six-bold";
export const id="dl_c76447c0cf4c44f48439";
export const url=new URL("../icons/ui/settings/gear-six/gear-six-bold.svg?v=78046b12e51bcbb83a744bf49cb2b6f6830e102374a58d9e08702cb995f9f95f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
