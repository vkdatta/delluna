export const name="copyright-fill";
export const id="dl_5c9c9c6bb1234aeb9ea4";
export const url=new URL("../icons/symbols/flags-signs/copyright/copyright-fill.svg?v=99f2c74769dde3ed179d75b2fd5a55e2f381a8e0ca7fb28f95ec6a4e141d7bc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
