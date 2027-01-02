export const name="branding-watermark-fill";
export const id="dl_c5b67858825b571f5548";
export const url=new URL("../icons/ui/layout-panels/branding-watermark/branding-watermark-fill.svg?v=232ef74b58ff2ac9b28b29488bdd4b0d040738514224bf17f6536a111307a26a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
