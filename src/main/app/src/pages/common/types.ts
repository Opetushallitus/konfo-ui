import { ContentfulLinkki, ContentfulNosto } from '#/src/types/ContentfulTypes';

export type NostoType = {
  id: string;
  otsikko: string;
  teksti?: string;
  kuvaUrl?: string;
  color?: ContentfulNosto['color'];
  tyyppi?: string;
  asiasanat?: Array<string>;
  julkaisuaika?: string;
  linkit?: Array<{
    id: string;
    teksti?: string;
    href?: string;
    variant?: ContentfulLinkki['variant'];
  }>;
};

export type SivuOsio = {
  otsikko?: string;
  nostot: Array<NostoType>;
};

export type YhteystiedotType = {
  otsikko?: string;
  sisalto?: string;
};

export type NostoRef = { id: string } | undefined;
