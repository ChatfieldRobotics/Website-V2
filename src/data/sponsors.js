// Logos are imported (not in /public) so each build gives them a content-hashed
// filename: a replaced logo can't get stuck in a browser or Cloudflare cache.
import yeaLogo from "../assets/sponsors/yea.webp";
import geneHaasLogo from "../assets/sponsors/gene-haas.webp";
import frcTeesLogo from "../assets/sponsors/FRCTees.webp";
import fabworksLogo from "../assets/sponsors/fabworks.webp";
import medtronicLogo from "../assets/sponsors/medtronic.webp";
import rmfgLogo from "../assets/sponsors/rmfg.webp";

export const sponsors = [
  { name: "YEA", logo: yeaLogo, url: "https://youngengineers.us/" },
  {
    name: "Gene Haas",
    logo: geneHaasLogo,
    url: "https://www.ghaasfoundation.org/",
  },
  { name: "FRCTees", logo: frcTeesLogo, url: "https://frctees.com/" },
  {
    name: "Fabworks",
    logo: fabworksLogo,
    url: "https://www.fabworks.com/",
  },
  {
    name: "Medtronic",
    logo: medtronicLogo,
    url: "https://www.medtronic.com/",
  },
  {
    name: "RMFG",
    logo: rmfgLogo,
    url: "https://www.rmfg.com/",
  },
];
