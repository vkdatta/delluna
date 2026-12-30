export const name="list-chevrons-down-up";
export const id="dl_8c3f5a31b788449aa28e";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-down-up/list-chevrons-down-up.svg?v=297a1a86c484eeeb42bea4c3c9da34e4e278611da06801ce6ffe5b2438fccb5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
