export const name="accessibility-bold";
export const id="dl_2031769ed5d34472a1be";
export const url=new URL("../icons/icons/accessibility/accessibility-bold.svg?v=e04475c00a44f07ebd4db8bf825306d189646a8ca544065963b68e769995090c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
