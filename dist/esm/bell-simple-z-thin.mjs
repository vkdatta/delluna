export const name="bell-simple-z-thin";
export const id="dl_9c6270b35b224e31b4e8";
export const url=new URL("../icons/ui/status-alerts/bell-simple-z/bell-simple-z-thin.svg?v=b396ab897683e71f4b29148057684c20988497676496f2b5e571a6d719844259",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
