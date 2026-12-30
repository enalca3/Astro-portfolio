import { AppConfig } from '@/utils/AppConfig';

import { FooterCopyright, Section } from './Components';

const Footer = () => (
  <Section>
    <FooterCopyright site_name={AppConfig.author} />
  </Section>
);

export { Footer };
