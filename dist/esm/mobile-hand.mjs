export const name="mobile-hand";
export const id="dl_40fa1ea046640923da1c";
export const url=new URL("../icons/mobile/phone/mobile-hand/mobile-hand.svg?v=8da479ab10a52acda7698ebfa26d346a81f78bf333571c8eacd67a19dc729452",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
