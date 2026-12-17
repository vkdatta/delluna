export const name="envelope-simple-open-duotone";
export const id="dl_d07b0b003d064a22ac92";
export const url=new URL("../icons/communication/email/envelope-simple-open/envelope-simple-open-duotone.svg?v=9c7e8de662402a168844c055a667a1834219131fbb227cca19e05fc6e1554a1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
