export const name="text-b";
export const id="dl_b88555efda71b59972b7";
export const url=new URL("../icons/text-editing/headings-fonts/text-b/text-b.svg?v=39dc3c7bafeb11d9d6dc982201d60b52e84ffdbf35833d4b1dfaa298c68518b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
