export const name="chevrons-up-bold";
export const id="dl_2fe2317b90c14d139cd5";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up/chevrons-up-bold.svg?v=dccf72d0c61ca2fa5d9ce943f3fbe84e68c70f24f7dfb91a4c3d8080d9b85aff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
