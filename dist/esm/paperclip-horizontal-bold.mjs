export const name="paperclip-horizontal-bold";
export const id="dl_4b7abac6d5eb46fcaf10";
export const url=new URL("../icons/communication/sharing-links/paperclip-horizontal/paperclip-horizontal-bold.svg?v=91fca4cde071d6414e5e42304883fb1cf3658f0eb8e7026393dca346befbf951",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
