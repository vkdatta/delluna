export const name="arrow-elbow-down-right-duotone";
export const id="dl_ede73f7a7ebf40dc9393";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-right/arrow-elbow-down-right-duotone.svg?v=8eb18883d1a3476d2fe0c325e226bade7fe189926617d88e96acf4c091dbea38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
