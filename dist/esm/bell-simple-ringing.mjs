export const name="bell-simple-ringing";
export const id="dl_e46a335edd854eaab98b";
export const url=new URL("../icons/ui/status-alerts/bell-simple-ringing/bell-simple-ringing.svg?v=d316f0e9450be4e78f75d16ccaca40eacb33dcd65683f8e8431a455616ff7c1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
