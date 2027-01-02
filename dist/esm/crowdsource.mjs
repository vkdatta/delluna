export const name="crowdsource";
export const id="dl_8405c5ae5ebe42f6c181";
export const url=new URL("../icons/people/groups-community/crowdsource/crowdsource.svg?v=bd5b78a0afad5b90f22e8d5166b803d6a34cded2b3e64ffce26aa75bf82e508c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
