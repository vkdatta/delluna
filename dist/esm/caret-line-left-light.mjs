export const name="caret-line-left-light";
export const id="dl_be747e09edcf48a8a790";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-left/caret-line-left-light.svg?v=184f257fed9f13d54a1c2a129ee7373a9319e2aa081bd2d06fc7b60bfe7f62eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
