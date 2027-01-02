export const name="ifl";
export const id="dl_432a7658dc618568ff53";
export const url=new URL("../icons/development/code/ifl/ifl.svg?v=c441634e9c98a53e33800b79217dfa3477194daf46988530d27beccc84e9b134",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
