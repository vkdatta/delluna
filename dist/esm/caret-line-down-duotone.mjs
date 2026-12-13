export const name="caret-line-down-duotone";
export const id="dl_b423fda56265429583a8";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-down/caret-line-down-duotone.svg?v=644087b6989fd8d2fb39c87792ab0403425cd97bffb72575aa117709463417d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
