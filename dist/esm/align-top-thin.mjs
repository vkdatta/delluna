export const name="align-top-thin";
export const id="dl_f39144a8acc3404dac04";
export const url=new URL("../icons/ui/alignment-distribution/align-top/align-top-thin.svg?v=d117433c090233c3b68269555882bfdb8e9184ecdbf4cdfcb4bfd53b5a42a10d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
