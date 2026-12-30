export const name="chevron-up";
export const id="dl_a48732026acd4dd6adb3";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-up/chevron-up.svg?v=dbac9dfa1ea6bfc1797a8a52239d680c1b5ef1e71a19689ebbbce20ce54a3d61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
