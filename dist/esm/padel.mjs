export const name="padel";
export const id="dl_1eccdaa75918b6a46a69";
export const url=new URL("../icons/leisure/sports/padel/padel.svg?v=9bbe3191cc9efc36a40d091f57082fc86d76636ddc2c00740c6779e94f8fd8f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
