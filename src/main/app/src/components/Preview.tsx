import removeMd from 'remove-markdown';

const AT_LEAST_AMOUNT = 200;

export const Preview = ({ markdown }: { markdown?: string }) => {
  if (!markdown || typeof markdown !== 'string') {
    return null;
  }
  const plainText = String(removeMd(markdown) ?? '');
  const textAsSentences = plainText.match(/[^.!?]+[.!?]+/g);
  const preview = textAsSentences
    ? textAsSentences.reduce(
        (paragraph: string, sentence: string) =>
          paragraph.length < AT_LEAST_AMOUNT && sentence[0].toUpperCase() === sentence[0]
            ? paragraph + sentence
            : paragraph,
        ''
      )
    : plainText.slice(0, AT_LEAST_AMOUNT);
  return preview ? <p>{preview}</p> : null;
};
