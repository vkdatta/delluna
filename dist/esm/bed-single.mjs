export const name="bed-single";
export const id="dl_4bcc2446ca83443bab7d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/bed-single/bed-single.svg?v=85e487c13fb23cd06b87a45bee9d4f0109650d6ff1430997e3c2572a9a065124",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
