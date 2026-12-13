export const name="pencil-simple";
export const id="dl_560b33a61a8a441cb8aa";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple/pencil-simple.svg?v=999530da442f44d8cf0054364373d16150f3e082c2ac294a4988a9c3a4295c28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
