export const name="microwave-gen-fill";
export const id="dl_b6755ded97f412392cd6";
export const url=new URL("../icons/smart-home/appliances-kitchen/microwave-gen/microwave-gen-fill.svg?v=e9eb6776dfc9c8527b74620eea360bddd51003a6dc2b879a281367a52471c0a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
