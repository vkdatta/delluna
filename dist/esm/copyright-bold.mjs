export const name="copyright-bold";
export const id="dl_67155335205d4958bbd2";
export const url=new URL("../icons/symbols/flags-signs/copyright/copyright-bold.svg?v=c498eafc96f070ca1aad279c4844d40da4ca609d5d34906169326e65305c9393",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
