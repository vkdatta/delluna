export const name="chevrons-up-down-bold";
export const id="dl_53a44589ab304006b3cd";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up-down/chevrons-up-down-bold.svg?v=9ea5a01c127f9358dec36487367be0d54e2156442349cd71933c19b8bc0799e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
