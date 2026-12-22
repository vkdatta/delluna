export const name="mobile-arrow-right-fill";
export const id="dl_5ee16e78dab6b8259671";
export const url=new URL("../icons/mobile/phone/mobile-arrow-right/mobile-arrow-right-fill.svg?v=db83feb5cc1f8768e740084d071ed5b6ab1bfb7d063fc7c2a762801759366d7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
