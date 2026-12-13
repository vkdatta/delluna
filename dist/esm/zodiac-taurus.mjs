export const name="zodiac-taurus";
export const id="dl_3be4147e2a084c7a9211";
export const url=new URL("../icons/symbols/zodiac-astrology/zodiac-taurus/zodiac-taurus.svg?v=a2c86c4ec5eea0d7c799fc39ff668937d36ccaea8cdc2421f02892739256f9a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
