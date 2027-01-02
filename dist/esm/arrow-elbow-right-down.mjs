export const name="arrow-elbow-right-down";
export const id="dl_011717ec590a47b4b750";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-down/arrow-elbow-right-down.svg?v=4e8aca56933433bda470f360481458ca47fcf24fc1b620cf1e4fc23ec0a6f4a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
