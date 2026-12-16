import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypeLinkkiSkeleton } from "./TypeLinkki";
import type { TypeNostoSkeleton } from "./TypeNosto";

export interface TypeFooterFields {
    name?: EntryFieldTypes.Symbol<"Footer">;
    content?: EntryFieldTypes.Text;
    contentCenter?: EntryFieldTypes.Text;
    contentRight?: EntryFieldTypes.Text;
    lopputekstit?: EntryFieldTypes.Text;
    konfoLinkit?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeLinkkiSkeleton>>;
    kuvaus?: EntryFieldTypes.EntryLink<TypeNostoSkeleton>;
    ulkoisetPalvelut?: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeNostoSkeleton>>;
}

export type TypeFooterSkeleton = EntrySkeletonType<TypeFooterFields, "footer">;
export type TypeFooter<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeFooterSkeleton, Modifiers, Locales>;
