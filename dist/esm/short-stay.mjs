export const name="short-stay";
export const id="dl_6014b787a70dc4c4f935";
export const url=new URL("../icons/mobile/screen-display/short-stay/short-stay.svg?v=3b1d1b9c5ead0b5981a49373378c8931f7e2ee297225bf297c85644aa6210d98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
