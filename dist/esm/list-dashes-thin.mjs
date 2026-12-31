export const name="list-dashes-thin";
export const id="dl_2dc5df2c96234f898e01";
export const url=new URL("../icons/text-editing/lists/list-dashes/list-dashes-thin.svg?v=cb0ed2bc24c40ca4d00ee756743798df2d03fe40fea1e4b0597a4c7886a493d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
