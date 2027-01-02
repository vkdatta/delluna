export const name="owl-fill";
export const id="dl_7728776d709b937a487a";
export const url=new URL("../icons/nature/animals-insects/owl/owl-fill.svg?v=1b40448db95bbaefcb9a807dca241681292402a2f038939e1de24fbdb9b0e7b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
