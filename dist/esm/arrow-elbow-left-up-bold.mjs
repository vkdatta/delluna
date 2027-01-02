export const name="arrow-elbow-left-up-bold";
export const id="dl_c144124b9e9d48fdad58";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-up/arrow-elbow-left-up-bold.svg?v=2abaed0942710ae5a44e9f7181e4b3cdf6583d4e961c0b940556793acd5a54be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
