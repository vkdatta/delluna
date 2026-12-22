export const name="discover-tune";
export const id="dl_c108d45eaa3cb5ecb4e8";
export const url=new URL("../icons/ui/selection-controls/discover-tune/discover-tune.svg?v=57481d80ee2032122a6fc8b97e74094336031c974ff2c470f8ab4d19daecc7c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
