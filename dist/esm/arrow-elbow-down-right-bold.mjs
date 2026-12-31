export const name="arrow-elbow-down-right-bold";
export const id="dl_4a2235ef9c594465a38f";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-right/arrow-elbow-down-right-bold.svg?v=8530f9e3af6d2bac5cddb032652b723887fd6c0ac8f2ad8c9774e622defe2a9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
