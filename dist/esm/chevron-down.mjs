export const name="chevron-down";
export const id="dl_f924df015f37487cadaa";
export const url=new URL("../icons/arrows/chevrons-carets/chevron-down/chevron-down.svg?v=83bb763394d8a0e30e150e44f5f7a9626ce322f233ad5b8fa6e5ef4f11a7f4c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
