export const name="format-shapes";
export const id="dl_a605924c8de5339356fb";
export const url=new URL("../icons/text-editing/formatting/format-shapes/format-shapes.svg?v=9919a4186dd2812f124ebfda1b91a025f6f833695c886ab34e31465abff61cc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
