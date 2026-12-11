import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import { TypeFaqSkeleton } from "./TypeFaq";

export interface TypeUseinKysytytKysymyksetFields {
    otsikko: EntryFieldTypes.Symbol;
    useinKysytytKysymykset: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeFaqSkeleton>>;
}

export type TypeUseinKysytytKysymyksetOsioSkeleton = EntrySkeletonType<TypeUseinKysytytKysymyksetFields, "useinKysytytKysymyksetOsio">;
export type TypeUseinKysytytKysymyksetOsio<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeUseinKysytytKysymyksetOsioSkeleton, Modifiers, Locales>;
