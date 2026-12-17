export const name="copy-light";
export const id="dl_f1f9dc940781430195f9";
export const url=new URL("../icons/ui/actions/copy/copy-light.svg?v=b21ef559e819123a013d96d82be8525f9e35abe09a07ad4092ab8096f38b877a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
