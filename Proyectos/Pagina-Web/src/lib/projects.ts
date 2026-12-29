import casaArtistasCorte from "@/assets/casa-artistas-corte.png.asset.json";
import casaArtistasPlantas from "@/assets/casa-artistas-plantas.png.asset.json";
import conjuntoAerea from "@/assets/conjunto-viviendas-aerea.png.asset.json";
import conjuntoCortes from "@/assets/conjunto-viviendas-cortes.png.asset.json";
import conjuntoDetalle from "@/assets/conjunto-viviendas-detalle.png.asset.json";
import conjuntoMaqueta from "@/assets/conjunto-viviendas-maqueta.png.asset.json";
import conjuntoCroquis from "@/assets/conjunto-viviendas-croquis.png.asset.json";
import conjuntoViviendas from "@/assets/conjunto-viviendas-esquema.png.asset.json";
import conjuntoImplantacion from "@/assets/conjunto-viviendas-implantacion.png.asset.json";
import conjuntoPlanta from "@/assets/conjunto-viviendas-planta.png.asset.json";
import conjuntoUnidad from "@/assets/conjunto-viviendas-unidad.png.asset.json";
import escuelaTecnicaAerea from "@/assets/escuela-tecnica-aerea.png.asset.json";
import escuelaTecnicaCortes from "@/assets/escuela-tecnica-cortes.png.asset.json";
import escuelaTecnicaCroquis from "@/assets/escuela-tecnica-croquis.png.asset.json";
import escuelaTecnicaEsquema from "@/assets/escuela-tecnica-esquema.png.asset.json";
import escuelaTecnicaMaqueta from "@/assets/escuela-tecnica-maqueta.png.asset.json";
import escuelaTecnicaImplantacion from "@/assets/escuela-tecnica-implantacion.png.asset.json";
import escuelaTecnicaPlanta from "@/assets/escuela-tecnica-planta.png.asset.json";
import escuelaTecnicaTaller from "@/assets/escuela-tecnica-taller.png.asset.json";
import escuelaTecnicaVistas from "@/assets/escuela-tecnica-vistas.png.asset.json";

export type Plate = { src: string; alt: string; width: number; height: number };

// A spread after a project's first one: either one image filling the left page with a column of
// images on the right, or one wide image running across both pages (edge to edge with `bleed`).
export type Spread =
  | { left: Plate; right: Plate[] }
  | { wide: Plate; caption?: string; bleed?: boolean };

export type Project = {
  title: string;
  location: string;
  // Optional: a project that opens with text only leaves the right page to its intro.
  image?: string;
  // Natural size of the image in pixels; defaults to the 1152x1440 portrait plates.
  imageSize?: { width: number; height: number };
  // With an intro, the left page shows only the title and place, and the intro sits under the image.
  intro?: string;
  year?: string;
  course?: string;
  program?: string;
  area?: string;
  description?: string;
  caption?: string;
  extraSpreads?: Spread[];
};

// The book never has fewer sheets than this; blank sheets fill the gap before the back cover.
export const MIN_SHEETS = 16;

export const owner = {
  name: "Pilar Carracedo",
  role: "Estudiante de Arquitectura - UBA",
  year: "2026",
};

// Each project fills one spread of the book: text on the left page, image on the right.
export const projects: Project[] = [
  {
    title: "Conjunto de viviendas",
    year: "2026",
    location: "Paternal",
    image: conjuntoViviendas.url,
    imageSize: { width: 360, height: 246 },
    intro:
      "Conjunto de siete viviendas, organizado a partir de una trama de módulos que alternan espacios construidos y vacíos. La disposición de las unidades genera patios, recorridos y lugares de encuentro, buscando integrar la vida privada con una experiencia colectiva.",
    extraSpreads: [
      {
        left: {
          src: conjuntoImplantacion.url,
          alt: "Conjunto de viviendas: planta de implantación en el barrio",
          width: 472,
          height: 625,
        },
        right: [
          {
            src: conjuntoAerea.url,
            alt: "Conjunto de viviendas: vista aérea",
            width: 325,
            height: 297,
          },
          {
            src: conjuntoCroquis.url,
            alt: "Conjunto de viviendas: croquis de la trama de módulos",
            width: 260,
            height: 125,
          },
        ],
      },
      {
        wide: {
          src: conjuntoPlanta.url,
          alt: "Conjunto de viviendas: planta del conjunto",
          width: 960,
          height: 623,
        },
        caption: "Planta",
      },
      {
        wide: {
          src: conjuntoCortes.url,
          alt: "Conjunto de viviendas: cortes",
          width: 927,
          height: 577,
        },
        caption: "Cortes",
      },
      {
        wide: {
          src: conjuntoUnidad.url,
          alt: "Conjunto de viviendas: planta de una unidad esc. 1:50, croquis de público y privado, y vistas del patio, el estar y el dormitorio",
          width: 916,
          height: 642,
        },
        bleed: true,
      },
      {
        wide: {
          src: conjuntoDetalle.url,
          alt: "Conjunto de viviendas: vista interior hacia el patio y detalle constructivo esc. 1:20",
          width: 713,
          height: 483,
        },
        bleed: true,
      },
      {
        wide: {
          src: conjuntoMaqueta.url,
          alt: "Conjunto de viviendas: dos fotos de la maqueta",
          width: 691,
          height: 475,
        },
        bleed: true,
      },
    ],
  },
  {
    title: "Escuela técnica de educación profesional secundaria",
    year: "2026",
    location: "Nuñez",
    image: escuelaTecnicaEsquema.url,
    imageSize: { width: 240, height: 157 },
    intro:
      "Espacio de aprendizaje, encuentro y experimentación. Se organiza a partir de una serie de volúmenes y patios que articulan aulas, talleres y espacios comunes, generando distintas relaciones entre interior y exterior. La luz natural, la vegetación y el juego de alturas acompañan la experiencia cotidiana de aprender y habitar la escuela.",
    extraSpreads: [
      {
        left: {
          src: escuelaTecnicaImplantacion.url,
          alt: "Escuela técnica: planta de implantación en el barrio",
          width: 379,
          height: 536,
        },
        right: [
          {
            src: escuelaTecnicaAerea.url,
            alt: "Escuela técnica: vista aérea",
            width: 273,
            height: 254,
          },
          {
            src: escuelaTecnicaCroquis.url,
            alt: "Escuela técnica: croquis de aulas, talleres, SUM y circulación",
            width: 209,
            height: 91,
          },
        ],
      },
      {
        wide: {
          src: escuelaTecnicaPlanta.url,
          alt: "Escuela técnica: planta",
          width: 654,
          height: 415,
        },
        caption: "Planta",
      },
      {
        wide: {
          src: escuelaTecnicaVistas.url,
          alt: "Escuela técnica: vista frontal, vista posterior y tres imágenes del acceso, el hall y la galería",
          width: 702,
          height: 508,
        },
        bleed: true,
      },
      {
        wide: {
          src: escuelaTecnicaCortes.url,
          alt: "Escuela técnica: tres imágenes del patio, un aula y el jardín, y dos cortes transversales",
          width: 740,
          height: 512,
        },
        bleed: true,
      },
      {
        wide: {
          src: escuelaTecnicaTaller.url,
          alt: "Escuela técnica: corte esc. 1:50, planta esc. 1:50 e imagen interior del taller",
          width: 747,
          height: 511,
        },
        bleed: true,
      },
      {
        wide: {
          src: escuelaTecnicaMaqueta.url,
          alt: "Escuela técnica: tres fotos de la maqueta",
          width: 697,
          height: 467,
        },
        bleed: true,
      },
    ],
  },
  {
    title: "Casa para artistas",
    year: "2025",
    location: "Coghlan",
    intro:
      "Busca acompañar los procesos creativos y la vida cotidiana a través de patios, espacios abiertos y una relación constante con la naturaleza. Propone un habitar que integra creación, encuentro e inspiración.",
    extraSpreads: [
      {
        wide: {
          src: casaArtistasPlantas.url,
          alt: "Casa para artistas: planta baja, planta alta, corte transversal e imagen del patio",
          width: 710,
          height: 477,
        },
        bleed: true,
      },
      {
        wide: {
          src: casaArtistasCorte.url,
          alt: "Casa para artistas: corte longitudinal, imagen exterior y foto de la maqueta",
          width: 693,
          height: 473,
        },
        bleed: true,
      },
    ],
  },
];
