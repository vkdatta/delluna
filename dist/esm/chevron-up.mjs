export const name="chevron-up";
export const id="dl_a48732026acd4dd6adb3";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-up/chevron-up.svg?v=ee0923a6fdc3fb01248ef16ebdc7685a861f36e70bd425ef8a76bd2165c07b0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
