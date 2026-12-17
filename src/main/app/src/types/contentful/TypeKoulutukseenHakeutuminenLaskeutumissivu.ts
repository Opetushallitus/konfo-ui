import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypeContentSkeleton } from "./TypeContent";
import type { TypeNostoSkeleton } from "./TypeNosto";

export interface TypeKoulutukseenHakeutuminenLaskeutumissivuFields {
    nimi: EntryFieldTypes.Symbol;
    kuvaDesktop: EntryFieldTypes.AssetLink;
    kuvaMobiili?: EntryFieldTypes.AssetLink;
    ylatasonNostot?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeNostoSkeleton>>;
    oikopolutOtsikko: EntryFieldTypes.Symbol;
    oikopolutSisallot?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeContentSkeleton>>;
    ajankohtaistaOtsikko?: EntryFieldTypes.Symbol;
    ajankohtaistaNostot?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeNostoSkeleton>>;
    ohjeetJaTukiOtsikko?: EntryFieldTypes.Symbol;
    ohjeetJaTukiNostot?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeNostoSkeleton>>;
}

export type TypeKoulutukseenHakeutuminenLaskeutumissivuSkeleton = EntrySkeletonType<TypeKoulutukseenHakeutuminenLaskeutumissivuFields, "koulutukseenHakeutuminenLaskeutumissivu">;
export type TypeKoulutukseenHakeutuminenLaskeutumissivu<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeKoulutukseenHakeutuminenLaskeutumissivuSkeleton, Modifiers, Locales>;
