export const name="arrow-elbow-down-left";
export const id="dl_34a779d9c393480192dc";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-left/arrow-elbow-down-left.svg?v=8a9fbb86c61e9471bdc31a6dc949754132e6663320759c61859f102f621f89ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
