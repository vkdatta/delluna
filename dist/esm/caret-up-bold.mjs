export const name="caret-up-bold";
export const id="dl_f46c881fddc7424f9b55";
export const url=new URL("../icons/arrows/chevrons-carets/caret-up/caret-up-bold.svg?v=daf7107329787e8f4fd5b5ccf194cf5ae00a0d44d004421696dad770da06371a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
