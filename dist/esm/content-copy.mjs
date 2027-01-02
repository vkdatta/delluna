export const name="content-copy";
export const id="dl_ddcbf2516ad7da60709e";
export const url=new URL("../icons/ui/actions/content-copy/content-copy.svg?v=79fb8799f5e6bb30cec96cf1aa92832a309e91c9ccf47f4f2d322f31c43b18b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
