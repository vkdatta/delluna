export const name="arrow-elbow-up-left-fill";
export const id="dl_2b3fdbad991a4fa185f0";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-left/arrow-elbow-up-left-fill.svg?v=40df2e4bde10e369eb55bb6673b4fb3e50e2f018b333a91283f6680a87ead595",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
