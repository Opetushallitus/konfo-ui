import { useId } from 'react';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { SmartLink } from '#/src/components/common/SmartLink';
import { useContentful } from '#/src/hooks/useContentful';
import { styled } from '#/src/theme';
import {
  ContentfulLink,
  ContentfulLinkki,
  ContentfulValikko,
} from '#/src/types/ContentfulTypes';
import { ophColors } from '@opetushallitus/oph-design-system';

const Otsikko = styled('h2')(({ theme }) => ({
  textTransform: 'uppercase',
  fontWeight: 600,
  fontSize: '15px',
  color: ophColors.grey900,
  margin: theme.spacing(4, 0, 1, 0),
}));

const MenuList = styled('ul')(({ theme }) => ({
  ...theme.typography.body1,
  listStyle: 'none',
  margin: 0,
  padding: 0,
}));

const BorderedItem = styled('li')({
  color: ophColors.grey900,
  borderTop: `1px solid ${ophColors.grey400}`,
  '&:last-child': {
    borderBottom: `1px solid ${ophColors.grey400}`,
  },
});

// Yhteiset tyylit linkeille ja painikkeille, jotta ne näyttävät samalta.
const menuItemStyles = {
  display: 'flex',
  alignItems: 'stretch',
  width: '100%',
  padding: 0,
  color: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: ophColors.grey50,
  },
  '&:focus-visible': {
    outline: `2px solid ${ophColors.grey900}`,
    outlineOffset: '-2px',
  },
} as const;

// Valikon avaaminen tai sulkeminen ei ole navigointia, joten niihin käytetään painiketta.
const MenuButton = styled('button')({
  ...menuItemStyles,
  font: 'inherit',
  textAlign: 'left',
  background: 'none',
  fontWeight: 'inherit',
  border: 0,
});

const MenuText = styled('span')(({ theme }) => ({
  flex: '1 1 auto',
  margin: theme.spacing(1.5, 0),
  paddingLeft: theme.spacing(2),
}));

const IconBox = styled('span')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  minWidth: '48px',
});

// SmartLink (RouterLink) lisää linkkiin sovelluksen basenamen (/konfo), joten linkki toimii myös avattaessa uuteen välilehteen
const MenuSmartLink = styled(SmartLink)(menuItemStyles);

const SivuItem = ({
  name,
  href,
  onClick,
}: {
  name: string;
  href: string;
  onClick: () => void;
}) => (
  <BorderedItem>
    <MenuSmartLink href={href} onClick={onClick}>
      <MenuText>{name}</MenuText>
    </MenuSmartLink>
  </BorderedItem>
);

const LinkkiItem = ({
  linkki,
  onClick,
}: {
  linkki: ContentfulLinkki;
  onClick: () => void;
}) => (
  <BorderedItem>
    <MenuSmartLink href={linkki.href} title={linkki.title} onClick={onClick}>
      {linkki.ikoni && (
        <IconBox aria-hidden="true" sx={{ color: ophColors.green2 }}>
          <MaterialIcon icon={linkki.ikoni as MaterialIconName} variant="outlined" />
        </IconBox>
      )}
      <MenuText sx={linkki.ikoni ? { paddingLeft: 0 } : undefined}>
        {linkki.teksti}
      </MenuText>
    </MenuSmartLink>
  </BorderedItem>
);

// Attribuutit, joiden avulla SideMenu siirtää fokuksen valikkotason vaihtuessa: alivalikkoon
// siirryttäessä paluupainikkeeseen ja takaisin palattaessa alivalikon avanneeseen painikkeeseen
export const VALIKKO_ID_ATTR = 'data-valikko-id';
export const BACK_BUTTON_ATTR = 'data-valikko-back';

const ValikkoItem = ({
  name,
  id,
  select,
}: {
  name: string;
  id: string;
  select: (id: string) => void;
}) => (
  <BorderedItem>
    <MenuButton type="button" onClick={() => select(id)} {...{ [VALIKKO_ID_ATTR]: id }}>
      <MenuText>{name}</MenuText>
      <IconBox aria-hidden="true" sx={{ borderLeft: `1px solid ${ophColors.grey400}` }}>
        <MaterialIcon icon="chevron_right" sx={{ color: ophColors.green2 }} />
      </IconBox>
    </MenuButton>
  </BorderedItem>
);

// Paluu avatusta valikosta edelliselle tasolle
export const SidebarBackButton = ({
  valikko,
  deselect,
}: {
  valikko: ContentfulValikko;
  deselect: () => void;
}) => (
  <MenuButton
    type="button"
    onClick={deselect}
    {...{ [BACK_BUTTON_ATTR]: true }}
    sx={{
      typography: 'body1',
      marginTop: 4,
      paddingLeft: 0,
      backgroundColor: ophColors.grey50,
      fontWeight: 600,
    }}>
    <IconBox
      aria-hidden="true"
      sx={{
        backgroundColor: ophColors.green2,
      }}>
      <MaterialIcon icon="chevron_left" sx={{ color: ophColors.white }} />
    </IconBox>
    <MenuText>{valikko.name}</MenuText>
  </MenuButton>
);

export const SidebarValikko = (props: {
  select: (id: string) => void;
  closeMenu: () => void;
  name: string;
  links: Array<ContentfulLink>;
}) => {
  const { forwardTo, data } = useContentful();
  const { select, closeMenu, name, links } = props;
  const headingId = useId();

  return (
    <nav aria-labelledby={headingId}>
      <Otsikko id={headingId}>{name}</Otsikko>
      <MenuList>
        {links.map((i) => {
          switch (i.type) {
            case 'sivu':
              return (
                <SivuItem
                  key={`sivu-item-${i.id}`}
                  name={i.name}
                  href={forwardTo(i.id)}
                  onClick={closeMenu}
                />
              );
            case 'linkki': {
              const linkki = data.linkki[i.id];
              return linkki ? (
                <LinkkiItem
                  key={`linkki-item-${i.id}`}
                  linkki={linkki}
                  onClick={closeMenu}
                />
              ) : null;
            }
            default:
              return (
                <ValikkoItem
                  key={`valikko-item-${i.id}`}
                  name={i.name}
                  id={i.id}
                  select={select}
                />
              );
          }
        })}
      </MenuList>
    </nav>
  );
};
