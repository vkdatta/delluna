export const name="skillet-cooktop";
export const id="dl_f6b95c855744f34cdfbd";
export const url=new URL("../icons/smart-home/appliances-kitchen/skillet-cooktop/skillet-cooktop.svg?v=ea68256b6a01038843d1159c8730e9221f31875046af7a81dcf58f194def5a03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
