export const name="arrow-elbow-up-right-bold";
export const id="dl_b354424976e64e78b80b";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-right/arrow-elbow-up-right-bold.svg?v=29a1b7678fc843ba69d0a9227352669ee5e87cfdcc8fea07b4886da5c27d8006",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
