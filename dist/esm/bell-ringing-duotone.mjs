export const name="bell-ringing-duotone";
export const id="dl_bed497535e4b4ecaa4a3";
export const url=new URL("../icons/ui/status-alerts/bell-ringing/bell-ringing-duotone.svg?v=44692990f4b6ae81264294df69c37ab2a753b5564f57c3e73eb63a7a692c587b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
