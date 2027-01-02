export const name="screenshot-tablet";
export const id="dl_a2f891ccbe8ad77ca0eb";
export const url=new URL("../icons/mobile/screen-display/screenshot-tablet/screenshot-tablet.svg?v=39a57a1c1557b30f29e20e38ac3a035bb5df0ca01f35ac20ad0336bd27e41ac6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
