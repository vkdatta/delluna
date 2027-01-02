export const name="call-made-fill";
export const id="dl_30b110f7f729da58703e";
export const url=new URL("../icons/communication/calls-contacts/call-made/call-made-fill.svg?v=1a0e6743f73709ac14ca61d3bc00111e88a6a9660a32a24f9d7c646726d05a87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
