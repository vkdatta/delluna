export const name="preview";
export const id="dl_6d08329b6201c11dd5b8";
export const url=new URL("../icons/ui/windows-tabs/preview/preview.svg?v=da72c0ead268ec1b2475ba168c75f548075795f58df853d62a78e3effe9d38a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
